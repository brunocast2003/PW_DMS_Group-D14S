# **Relazione – Here we Go** 

Componenti: \[Carlo Longobardo, IE22700270\], \[Alessandro Tedesco, IE22700147\]

**Indice**

* Dominio e applicazione  
* 1\. Operazioni e workload  
* 2\. Modellazione  
* 3\. Validazione  
* 4\. CRUD  
* 5\. Indici  
* 6\. Query e aggregation  
* 7\. Riflessione critica e uso dell'AI

# **Dominio e applicazione**

Il dominio applicativo riguarda l’analisi del calciomercato e delle società calcistiche dei principali campionati europei, basato su dati estratti da Transfermarkt. L’applicazione, realizzata su MongoDB, gestisce l’anagrafica dei calciatori (ruolo, nascita, cittadinanza), l’evoluzione storica delle quotazioni di mercato, lo storico dei trasferimenti e i profili dei club, inclusi stadi e composizione delle rose. L’obiettivo è supportare analisti e scout nel consultare rapidamente la carriera di un'atleta, confrontare i flussi di mercato tra club e campionati. Casi d’uso tipici sono la lettura dei passaggi di proprietà di un calciatore e lo studio della densità geografica dei club in un’area. Il dataset include le principali leghe europee; i codici campionato (es. IT1) riflettono l’etichettatura Transfermarkt, non necessariamente l’attuale stagione in corso.
Per lavorare con il dataset abbiamo eseguito alcuni script di preprocessing (file:Here we Go\import) per unire le coordinate degli stadi e quelle delle città di nascita dei calciatori in una singola proprietà di tipo point utilizzabile per le query su Compass. 


# **1\. Operazioni e workload**

| ID | Operazione | Tipo (R/W) | Frequenza stimata (Alta/Media/Bassa) | Campi di filtro/ordinamento | Motivazione della stima (1-2 righe) |
| :---- | :---- | :---- | :---- | :---- | :---- |
| OP1 |  Cercare i trasferimenti di un giocatore | R | Alta | Filtro: full_name Sort (interno al documento): transfers_history.date DESC | Conoscere i trasferimenti di un calciatore può essere molto utile per analizzare il suo stato di forma ed il momento attuale della carriera, quindi una ricerca eseguita più volte in un giorno. |
| OP2 | Trovare il giocatore con la valutazione attuale più alta di una squadra | R | Media | Filtro: profile.club_id Sort: ultimo valore di market_valuations.market_value_eur DESC | Il giocatore più importante della squadra coincide spesso con quello dal valore di mercato attuale più alto, è utile conoscerlo perchè influenza anche il flusso in entrata ed in uscita dalla rosa, un’operazione eseguita più volta a settimana |
| OP3 | Confrontare la densità di squadre in territori diversi | R | Bassa | Filtro: competition_id, stadium.location | Operazione analitica/geografica usata di rado poiché serve per studi territoriali o scouting di area, non per il lavoro quotidiano su singoli giocatori; stimata bassa (poche volte al mese o a stagione). |
| OP4 | Aggiornamento delle carriere dei calciatori | W | Bassa | Filtro: _id | Ogni sessione di calciomercato, vengono aggiornati i dati dei calciatori, se hanno cambiato squadra o se la loro valutazione è salita/diminuita, eseguita poche volte l’anno. |
| OP5 | stilare una lista di squadre di un campionato con le loro info | R | Media | Filtro: competition_id Sort: name ASC | Conoscere le squadre che giocano in un campionato, sapere la posizione dello stadio e del territorio dove sono situate è utile per capire anche i giocatori delle giovanili che potrebbero acquistare, una ricerca eseguita quasi ogni mese  |
| OP6 | cercare giocatori di un determinato ruolo con contratto in scadenza entro una data, ordinati per valuation più alta | R | Media | Filtro: profile.position, profile.contract_expires; Sort: profile.peak_valuation_eur DESC  | Individuare giocatori in scadenza è fondamentale per gli scout alla ricerca di occasioni a costo zero; operazione eseguita alcune volte a settimana.  |
| OP7 | Cercare giovani giocatori di un ruolo specifico nati dopo una certa data, ordinati per valutazione  | R | Media |  Filtro: profile.sub_position, bio.date_of_birth; Sort: profile.peak_valuation_eur DESC  | Operazione tipica dello scouting per individuare i migliori prospetti under in un ruolo specifico; eseguita alcune volte a settimana durante le finestre di mercato.  |

# **2\. Modellazione**

## **Relazione 1**

* **Cardinalità:** (1:N) player →  `market_valuations`; (1:N) player →  `transfers_history`.   
* **Scelta: Embedding** in `players` degli array `market_valuations` e `transfers_history`, ordinati temporalmente per data**.**  **Alternativa scartata (eventuale):** Collezioni separate `valuations` e `transfers` collegate con `$lookup`. Scartata perché le operazioni tipiche chiedono il profilo giocatore insieme allo storico, e i join a runtime sarebbero costosi.   
* **Operazioni che motivano la scelta:**  
   - OP1, scheda completa del calciatore in una sola lettura  
   - OP2, andamento delle quotazioni nel tempo  
   - OP4, storico trasferimenti (club, fee, valuation) senza join  
* **Rischio al crescere dei dati:** Se lo storico cresce molto, il documento può avvicinarsi al limite MongoDB di 16MB; in quel caso andrebbero archiviati gli eventi più vecchi o separate le collezioni.   
* **Esempio:** 

```json
player - anteprima
{
  "_id": 315969,
  "full_name": "Scott McTominay",
  "bio": { "date_of_birth": "1996-12-08", "country_of_birth": "England" },
  "market_valuations": [
    { "date": "2025-06-17", "value_eur": 50000000, "club_id": 6195 }
  ],
  "transfers_history": [
    { "date": "2024-08-30", 
      "from_club_name": "Man Utd", 
      "to_club_name": "Napoli", 
      "fee_eur": 30500000 }
  ]
}
```

## **Relazione 2**

* **Cardinalità:** (1:1) club →  stadio; (1:1)  club → blocco di statistiche di rosa (`squad_stats`).   
* **Scelta**: **Embedding**: in `clubs` annidiamo `stadium` (nome, capacity, lat, lon) e `squad_stats` (size, età media, stranieri, ecc.). Nessuna collezione `stadiums` separata.  **Alternativa scartata (eventuale)**: Collezione `stadiums` con `stadium_id` referenziato da `clubs`, oppure solo coordinate in campi piatti. Scartata perché la scheda club si legge quasi sempre insieme allo stadio e alle stats di rosa.   
* **Operazioni che motivano la scelta:**  
   - OP5, scheda club completa in una `find`  
   - OP3, filtri geografici sullo stadio (`stadium.lat` / `stadium.lon`)  
* **Rischio al crescere dei dati:** Basso: stadio e stats sono un sotto-documento fisso (non array che cresce). Unico rischio è duplicazione se più club condividessero lo stesso impianto (es. Olimpico) e i dati stadio andassero aggiornati in più documenti.   
* **Esempio:**  
  	
```json
club - anteprima
{
  "_id": 6195,
  "name": "SSC Napoli",
  "competition_id": "IT1",
  "squad_stats": {
         "squad_size": 41,
         "average_age": 27.1,
         "foreigners_number": 23
  },
  "stadium": {
    "name": "Diego Armando Maradona",
    "capacity": 54726,
    "lat": 40.8279652,
    "lon": 14.1929693
  }
}
```


## **Relazione 3**

* **Cardinalità:** (1:1) player →  `club` , il club\_id si collega con l’id della squadra  
* **Scelta: Ibrido** tra i 2 oggetti Players e Clubs, nell’oggetto player abbiamo l’id della squadra attuale ed il nome del club (accesso più frequente), l’id ci serve come collegamento per ulteriori info sul club corrente. **Alternativa scartata (eventuale):** Aggiungere altre info del club corrente all’oggetto player, Scartata perché le info ulteriori si sarebbero duplicate per ogni giocatore che gioca nella stessa squadra.  
* **Operazioni che motivano la scelta:**  
   - il profilo del giocatore con il nome del club in cui gioca con un singolo `find.`  
   - capire la squadra attuale senza un `$lookup.`  
* **Rischio al crescere dei dati:** Nullo, perché la squadra attuale di un giocatore è sempre e solo 1  
* **Esempio:**  
    
<table>
<tr>
<th>Player</th>
<th>Clubs</th>
</tr>
<tr>
<td>

```json
{
  "_id": 5664,
  "full_name": "Arnaud Le Lan",
  "profile": {
    "position": "Defender",
    "sub_position": "Left-Back",
    "club_id": 1158,
    "club_name": "FC Lorient",
    "contract_expires": null,
    "peak_valuation_eur": 1500000
  }
}
```

</td>
<td>

```json
{
  "_id": 1158,
  "name": "FC Lorient",
  "competition_id": "FR1",
  "current_coach": "Olivier Pantaloni",
  "market_value_eur": 0,
  "net_transfer_record": "€-1.00m",
  "squad_stats": {
    "squad_size": 23,
    "average_age": 25.6,
    "foreigners_number": 14,
    "foreigners_percentage": 60.9,
    "national_team_players": 8
  }
}
```

</td>
</tr>
</table>

# **3\. Validazione**

*Per ogni collezione, spiegare i vincoli imposti nel validatore e il motivo di ciascuno, ad esempio, quale errore nei dati previene. Indicare anche un vincolo che si è deciso di non imporre, e perché.*

**Collezione Players**

* **Campi obbligatori** (`_id`, `full_name`, `bio`, `profile`) e `additionalProperties: false`: prevengono schede incomplete o errori di battitura nei nomi dei campi.  
* **Tipi e range** (`height_in_cm` 140–230, coordinate `lat`/`lon`, importi `>= 0`): evitano unità errate (es. metri anziché cm) o valori economici/geografici impossibili.  
* **Enum e regex** (`foot`, `position`, date `YYYY-MM-DD`, `season` `YY/YY`): garantiscono uniformità nelle aggregazioni.

  **Esempio di inserimento rifiutato:** L’inserimento (\\Here we Go\\schema\\Invalid\_Insert\_Players.js) viene rifiutato per i vincoli sull’altezza, sull’enumeratore del piede principale del giocatore e l’ultimo vincolo sul prezzo del trasferimento minore di 0, il messaggio di errore è “**MongoServerError:** Document failed validation” (messaggio completo in “Here we Go\\schema\\error\_message\_player\_insert.txt”)

  **Vincolo NON imposto e motivo:** Nessun `enum` su `sub_position` e `country_of_birth`, né obbligatorietà su `contract_expires`, per gestire varianti terminologiche dei ruoli, stati storici (es. URSS) e calciatori ritirati o svincolati.

**Collezione Clubs**

* Campi obbligatori (\_id, name, competition\_id, squad\_stats, stadium) e additionalProperties: false: prevengono club senza identità/campionato o campi inventati.  
* Tipi e range (market\_value\_eur \>= 0, squad\_size 0–80, foreigners\_percentage 0–100, stadium.capacity \>= 0, lat/lon in range WGS84): evitano valori economici, di rosa o geografici impossibili.  
* Pattern su competition\_id (es. IT1, GB1): garantisce codici campionato uniformi nelle query per lega.


  **Esempio di inserimento rifiutato:** L’inserimento (\\Here we Go\\schema\\Invalid\_Insert\_Clubs.js) viene rifiutato per i vincoli sul pattern di competition\_id, sulla percentuale stranieri (\>100) e sulla latitudine dello stadio fuori range; il messaggio di errore è “**MongoServerError:** Document failed validation” (messaggio completo in “Here we Go\\schema\\error\_message\_club\_insert.txt”)

  **Vincolo NON imposto e motivo:** Nessun unique su stadium.name, né obbligatorietà di market\_value\_eur \> 0, per gestire impianti condivisi (es. Olimpico) e club con valore di mercato 0 o sconosciuto.

# **4\. CRUD**

| Operazione | File | OP di riferimento (sezione 1\) |
| :---- | :---- | :---- |
| Create giocatore | Here we Go\\crud\\create\_player.js | — |
| Read trasferimenti giocatore | Here we Go\\crud\\op1\_read\_transfers.js | OP1 |
| Read peak valuation per club | Here we Go\\crud\\op2\_read\_peak\_by\_club.js | OP2 |
| Update carriera (club \+ transfer \+ valuation) | Here we Go\\crud\\op4\_update\_career.js | OP4 |
| Update carriera (club \+ transfer \+ valuation) \- Upsert | Here we Go\\crud\\op4\_update\_career\_UPSERT.js | OP4 |
| Read club per campionato | Here we Go\\crud\\op5\_read\_clubs\_by\_competition.js | OP5 |
| Delete giocatore di test | Here we Go\\crud\\delete\_player.js | — |

* **Coerenza dei dati duplicati:**  
  Il campo `profile.club_name` duplica `clubs.name` per evitare lookup nelle operazioni di lettura più frequenti. In scrittura (OP4) aggiorniamo insieme `profile.club_id` e `profile.club_name`, ricaviamo prima `club.name` dalla collezione `clubs` usando il `club_id`; i nomi nei `transfers_history` restano storici e non si riallineano retroattivamente. 

# **5\. Indici**

| Indice | OP servite | Stage prima → dopo | docs Examined prima → dopo | keys Examined | nReturned | ms prima → dopo | File explain (Here we go/explain/) |
| :---: | :---: | :---: | :---- | :---: | :---: | :---: | :---: |
| `idx_full_name (full_name:1)`  | OP1 | COLLSCAN \-\> IXSCAN-FETCH | 50150 \-\> 1 | 0 \-\> 1  | 1 \-\> 1 | 92 \-\> 0 | idx\_full\_name\_before.json idx\_full\_name\_after.json  |
| `idx_club_id (profile.club_id:1)` | OP2 | COLLSCAN \-\> IXSCAN-FETCH | 50150 \-\> 98 | 0 \-\> 98 | 1 \-\> 1 | 69 \-\> 2 | idx\_club\_id\_before.json idx\_club\_id\_after.json  |
| `idx_competition_name (competition_id:1)` | OP5 | COLLSCAN \-\> IXSCAN-FETCH | 796 \-\> 39 | 0 \-\> 39 | 39 \-\> 39 | 1 \-\> 0 | idx\_competition\_name\_before.json idx\_competition\_name\_after.json  |
| `idx.position_peak_contract (profile.position:1, profile.peak_valuation_eur:-1, profile.contract_expires:1)` | OP6 | COLLSCAN-SORT \-\> IXSCAN-FETCH | 50150 \-\> 1213 | 0 \-\> 1485 | 1213 \-\> 1213 | 125 \-\> 12 | idx\_position\_peak\_contract\_before.json idx\_position\_peak\_contract\_after.json |
| `idx.position_peak_birth (profile.sub_position:1, profile.peak_valuation_eur:-1, bio.date_of_birth:1)` | OP7 | COLLSCAN-PROJECTION-SORT \-\> IXSCAN-FETCH-PROJECTION | 50150 \-\> 2508 | 0 \-\> 2654 | 2508 \-\> 2508 | 146 \-\> 13 | idx\_position\_peak\_birth\_before.json idx\_position\_peak\_birth\_after.json |

**Indici semplici** 

* **Indice { full\_name: 1 } (idx\_full\_name – Players):** Serve **OP1** (ricerca dei trasferimenti e della carriera di un singolo calciatore per nominativo). L'indice elimina il COLLSCAN sull'intera collezione *Players* (50.150 documenti), riducendo a 1 i documenti esaminati e abbattendo il tempo di risposta da 92 ms a 0 ms.  
* **Indice { "profile.club\_id": 1 } (idx\_club\_id – Players):** Serve **OP2** (estrazione della rosa di un club per individuare i giocatori con la *peak valuation* più elevata). Evita la scansione completa sui 50.150 documenti di *Players*, limitando l'accesso ai soli giocatori tesserati per la squadra cercata (es. 98 documenti esaminati) e riducendo la latenza da 69 ms a 2 ms.  
* **Indice `{ "competition_id": 1 }` (`idx_competition_name` – Clubs):** Serve **OP5** (lista delle squadre partecipanti a un campionato). L'indice singolo filtra direttamente per codice competizione evitando il `COLLSCAN` sui 796 club, riducendo i documenti esaminati a 39 e la latenza da 1 ms a 0 ms. 

**Indici composti – ordine dei campi (regola ESR):**

* **Indice composto ESR { "profile.position": 1, "profile.peak\_valuation\_eur": \-1, "profile.contract\_expires": 1 } (idx.position\_peak\_contract – Players):** Motiva **OP6** (ricerca di giocatori di un determinato ruolo in scadenza di contratto, ordinati per valore di mercato. Segue la regola ESR: **Equality** su profile.position (restringe al singolo reparto), **Sort** su profile.peak\_valuation\_eur: \-1 (ordina per valutazione decrescente eliminando lo stage SORT in memoria), **Range** su profile.contract\_expires (filtra le scadenze entro la data limite), portando i documenti esaminati da 50.150 a 1.213 e il tempo da 125 ms a 12 ms.  
* **Indice composto ESR { "profile.sub\_position": 1, "profile.peak\_valuation\_eur": \-1, "bio.date\_of\_birth": 1 } (idx.position\_peak\_birth – Players):** Motiva **OP7** (scouting di giovani giocatori di un ruolo specifico nati dopo una certa data, ordinati per valutazione massima). Applica rigorosamente la regola ESR: **Equality** su profile.sub\_position (isola il ruolo specifico), **Sort** su profile.peak\_valuation\_eur: \-1 (restituisce i profili già ordinati evitando il SORT in memoria) e **Range** su bio.date\_of\_birth (applica il filtro anagrafico), riducendo i documenti esaminati da 50.150 a 2.508 e la latenza da 146 ms a 13 ms.

**Indice scartato (e perché):**

* Solo {profile.peak\_valuation\_eur:-1}: non filtra per club/ruolo/paese; per OP2 è inutile rispetto al compound ESR.


# **6\. Query e aggregation**

## **Query (find) – operatori diversi (file : “Here we Go\\queries\\”)**

**Query 1 – confronto \+ proiezione**

  File: query1\_comparison\_projection.js

  Operatori: \$gt (confronto); proiezione dei soli campi scout.

  Scopo: elenco giocatori con peak\_valuation\_eur \> 50.000.000.

**Query 2 – logici \+ sort \+ limit**

  File: query2\_logical\_sort\_limit.js

  Operatori: \$and, \$in, \$gte; sort; limit (paginazione).

  Scopo: top 10 centrocampisti/attaccanti nati dal 1995 in poi per peak valuation (valutazione più alta avuta in carriera).

**Query 3 – array (\$elemMatch) \+ proiezione**

  File: query3\_array\_elemMatch.js

  Operatori: \$elemMatch su transfers\_history (array); confronto \$gt sulla fee.

  Scopo: chi ha almeno un trasferimento a Napoli con fee \> 10M.

 

## **Pipeline di aggregation (file: “Here we Go\\queries\\”)**

**Pipeline A – OP2 (top peak per club)**

top 5 peak valuation per club (es. Napoli 6195).	File: pipeline\_A.js

| Stage | Ruolo |
| :---- | :---- |
| \$match | Filtra i giocatori del club (Equality su profile.club\_id). |
| \$sort | Ordina per peak\_valuation\_eur decrescente. |
| \$limit | Taglia ai top 5 risultati. |
| \$project | Proietta solo i campi utili alla scheda scout. |


  **L'ordine degli stage influisce sulle prestazioni?** Sì: anticipare `$match` e `$limit` prima di `$project` riduce subito i documenti elaborati e sfrutta l’indice su `profile.club_id`. 

**Pipeline B – fee medie per stagione (\$unwind)**

analisi trasferimenti: fee medie per stagione (da array embed)   
File: pipeline\_B.js

| Stage | Ruolo  |
| :---- | :---- |
| \$unwind | Espande transfers\_history in un documento per trasferimento. |
| \$match | Tiene solo fee \> 0 (esclude prestiti/gratis). |
| \$group | Calcola n/avg/max fee per season. |
| \$sort | Ordina le stagioni per fee media decrescente. |
| \$limit | Mostra le top 10 stagioni. |

  **L'ordine degli stage influisce sulle prestazioni?** Sì: mettere `$match` e `$limit` prima di stage costosi riduce i documenti in memoria (un pre-`$match` prima di `$unwind` eviterebbe inoltre di espandere giocatori senza trasferimenti onerosi). 

 
**Pipeline C con \$lookup:** 

Arricchisce il profilo dei top player (peak valuation \>= 30M) con i dati del club attuale.   File: pipeline\_C.js

| Stage | Ruolo |
| :---- | :---- |
| \$match | Filtra i calciatori di interesse prima di eseguire la join. |
| \$lookup | Collega ciascun giocatore al documento del club attuale (`profile.club_id` → `clubs._id`).  |
| \$project | Estrae solo i dati anagrafici del giocatore e le info principali del club (stadio, lega).  |

  **L'ordine degli stage influisce sulle prestazioni?** Sì: filtrare con `$match` (e limitare i record) prima di `$lookup` evita di eseguire join inutili su tutti i documenti della collezione `players`. 


# **7\. Riflessione critica e uso dell'AI (max 250 parole)**

**Parti in cui è stata usata l'AI:**

Abbiamo usato l’AI su tre fronti concreti. (1) Data engineering: il raw Transfermarkt porta date tipo YYYY-MM-DD 00:00:00 e l’ETL le azzerava tutte; l’AI ha aiutato a correggere il parse, a recuperare DOB (date di nascita) mancanti (Wikipedia/Wikidata) e ad aggiungere le coordinate degli stadi. (2) MongoDB: bozze di \$jsonSchema poi completate manualmente.

**Un suggerimento rifiutato e perché:**

L’AI proponeva di accettare in blocco i DOB (date of birth) da Wikidata. Li abbiamo rifiutati quando i match collassavano su omonimi storici (Johannes Wolff 1900, Jan Finger 1906): un validator non corregge un’identità sbagliata. Meglio due player senza data che due date false.

**La decisione di cui siamo meno convinti:**

La decisione più fragile è l’embedding completo di market\_valuations e transfers\_history in players. Per OP1/OP2 evitiamo \$lookup e la scheda scout è immediata, ma il documento cresce con la carriera e il limite 16MB non è teorico. L’abbiamo tenuta perché il workload è read-heavy e per singolo player; se il dataset scala, andrebbe archiviato lo storico o spezzato in collezioni dedicate.

