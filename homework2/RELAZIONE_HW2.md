# **Relazione HW2 – Gruppo D14S**

Componenti: \[Vincenzo Vitolo, IE22700311\] \[Bruno Castellano, IE22700269\] \[Carlo Longobardo, IE22700270\] \[Alessandro Tedesco, IE22700147\]

## 1\. Workload esteso

| ID | Operazione | Tipo (R/W) | Frequenza stimata | Campi di filtro/ordinamento | Motivazione della stima (1 riga) |
| :---- | :---- | ----- | ----- | :---- | :---- |
| OP1 | Registrazione o rettifica VAR di un evento di una partita in corso o recente | W | Bassa | Filtro:game\_id | Gli interventi VAR sono episodi relativamente rari e legati a circostanze particolari, richiedendo poche modifiche nell'arco dell'anno calcistico. |
| OP2 | Classifica marcatori di una stagione  | R | Bassa | Filtro:competition\_idRaggruppamento:player\_idOrdinamento:COUNT(goal) DESC  | Rispetto alle prestazioni generali o allo storico, è un dato meno rilevante per un match analyst e fortemente vincolato alla singola stagione. |
| OP3 | Trovare il giocatore con la valutazione attuale più alta di una squadra | R | Media | Filtro: profile.club\_idSort: ultimo valore di market\_valuations.market\_value\_eur DESC | Il giocatore più importante della squadra coincide spesso con quello dal valore di mercato attuale più alto, è utile conoscerlo perchè influenza anche il flusso in entrata ed in uscita dalla rosa, un’operazione eseguita più volta a settimana |
| OP4 | Confrontare la densità di squadre in territori diversi | R | Bassa | Filtro: competition\_id, stadium.location | Operazione analitica/geografica usata di rado poiché serve per studi territoriali o scouting di area, non per il lavoro quotidiano su singoli giocatori; stimata bassa (poche volte al mese o a stagione). |
| OP5 | Trovare i compagni che hanno giocato più partite insieme nello stesso club | R | Media | Filtro: Player.player\_id (o full\_name), PLAYED\_IN.club\_idOrdinamento: Partite\_Insieme DESC | Info su scouting e analisi affinità vengono consultate abbastanza frequentemente da analisti e tifosi |
| OP6 | Top marcatori nello stadio di casa di un club | R | Media | Filtro: Club.club\_id (o name), PLAYED\_IN.goals \> 0Ordinamento: Gol\_Totali DESC | È una statistica consultata dai tifosi e dai club prima delle gare casalinghe per i record dello stadio. Frequente, ma non in maniera eccessiva |
| OP7 | Calcolare lo shortest path tra due calciatori tramite i club in cui hanno giocato | R | Bassa | Filtro: Player.full\_name (o player\_id) di partenza/arrivo, Club.club\_id NOT IN \[123, 515\] | È una ricerca dei gradi di separazione tra carriere di calciatori. Abbastanza utilizzata dagli utenti per esplorare legami storici tra calciatori |

 

## 

## 2\. Modellazione a grafo

| Elemento del dominio 1: \`Calciatore\` – \`Player\` Scelta: Nodo \`:Player\` (vincolo \`player\_id\_unique\`), con proprietà anagrafiche e di carriera (es. \`full\_name\`, ruolo, valutazione). Alternativa scartata: Ripetere i dati del calciatore dentro ogni partita o trasferimento, scartata per evitare ridondanza e facilitare cammini diretti tra carriere ed eventi. Operazioni che motivano la scelta: Motiva \`OP2\` (marcatori), \`OP3\` (massima valutazione nel club), \`OP5\` (compagni con più partite insieme) e \`OP7\` (\`shortestPath\` tra calciatori). Rischio al crescere dei dati (supernodi): Grado massimo 1.477 archi (media 48,7) su calciatori longevi; nei traversal multi-hop filtrare per \`player\_id\`/\`full\_name\` e limitare i salti. |
| :---- |

| Elemento del dominio 2: \`Società calcistica\` – \`Club\` Scelta:  Nodo \`:Club\` (vincolo \`club\_id\_unique\`) con proprietà del club (es. \`name\`, \`competition\_id\`). Alternativa scartata: Mantenere il club solo come attributo testuale o sotto-documento annidato, scartata perché impedirebbe collegamenti diretti con stadi, partite, giocatori e trasferimenti. Operazioni che motivano la scelta: Motiva \`OP3\` (valutazione per club), \`OP4\` (densità squadre), \`OP5\` (stesso club per compagni), \`OP6\` (stadio di casa) e \`OP7\` (\`club\_id NOT IN \[123, 515\]\`). Rischio al crescere dei dati (supernodi): Supernodo principale del grafo (max 23.507 archi, media 46,7); cammini non filtrati su \`:Club\` moltiplicano i rami esplorati e richiedono filtri mirati. |
| :---- |

| Elemento del dominio 3: \`Partita\` – \`Match\` Scelta: Nodo \`:Match\` (vincolo \`match\_id\_unique\`) con proprietà di gara (\`competition\_id\`, \`season\`, \`date\`, gol/spettatori) e archi \`\[:HOME\_TEAM\]\`, \`\[:AWAY\_TEAM\]\` verso \`:Club\` e \`\[:PLAYED\_AT\]\` verso \`:Stadium\`. Alternativa scartata: Modellare la gara come arco diretto \`(:Club)-\[:PLAYED\]-\>(:Club)\`, scartata perché non permetterebbe di legare facilmente eventi individuali, statistiche per atleta e impianto. Operazioni che motivano la scelta: Motiva \`OP1\` (rettifica VAR su \`game\_id\`), \`OP2\` (stagione/competizione), \`OP5\` (partite condivise) e \`OP6\` (gol nello stadio di casa). Rischio al crescere dei dati (supernodi): Grado massimo 85 archi (media 38,6); rischio supernodo contenuto per singola gara, gestibile filtrando per \`game\_id\`, \`competition\_id\` o \`season\`. |
| :---- |

 

| Elemento del dominio 4: \`Stadio\` – \`Stadium\` Scelta: Nodo \`:Stadium\` (vincolo \`stadium\_name\_unique\`) con proprietà dell'impianto (inclusa \`location\`), collegato tramite \`(:Club)-\[:HAS\_STADIUM\]-\>(:Stadium)\` e \`(:Match)-\[:PLAYED\_AT\]-\>(:Stadium)\`. Alternativa scartata: Lasciare \`stadium\` embedded dentro \`:Club\` o come stringa su \`:Match\`, scartata per evitare duplicazioni su impianti condivisi e rendere dirette le query territoriali e sugli stadi. Operazioni che motivano la scelta: Motiva \`OP4\` (densità squadre per \`competition\_id\` e \`stadium.location\`) e \`OP6\` (top marcatori nello stadio di casa attraversando \`Club\`, \`Stadium\`, \`Match\` e \`Player\`). Rischio al crescere dei dati (supernodi): Grado massimo 720 archi (media 23,7) su impianti molto usati; filtrare sempre per \`stadium.location\` o \`club\_id\`. |
| :---- |


| Elemento del dominio 5: \` Prestazioni ed eventi di gara\`  – \` PLAYED\_IN\`  ed \` EVENT\_IN\`  Scelta: Relazioni dirette \`(:Player)-\[:PLAYED\_IN\]-\>(:Match)\` (statistiche/presenza, es. \`goals\`) e \`(:Player)-\[:EVENT\_IN\]-\>(:Match)\` (eventi di gara). Alternativa scartata: Creare nodi intermedi \`:Appearance\` o \`:Event\`, scartata per non appesantire il grafo con milioni di nodi aggiuntivi e non raddoppiare i salti nelle query. Operazioni che motivano la scelta: Motiva \`OP1\` (eventi/VAR), \`OP2\` (gol per stagione), \`OP5\` (compagni sulla stessa partita) e \`OP6\` (marcatori con \`goals \> 0\`). Rischio al crescere dei dati (supernodi): Relazioni ad alta cardinalità (\`1.894.351\` \`PLAYED\_IN\`, \`1.274.470\` \`EVENT\_IN\`, con coppie multiple in date/eventi distinti); filtrare per \`player\_id\`, \`game\_id\` o soglie numeriche. |
| :---- |

 

| Elemento del dominio 6: \` Carriera, trasferimenti e valutazioni\`  – \` PLAYS\_FOR, TRANSFERRED\_TO, VALUED\_AT\`  Scelta: Relazioni dirette uscenti da \`:Player\` verso \`:Club\`: \`\[:PLAYS\_FOR\]\`, \`\[:TRANSFERRED\_TO\]\` e \`\[:VALUED\_AT\]\`. Alternativa scartata: Mantenere \`transfers\_history\` e \`market\_valuations\` come array su \`:Player\`, scartata perché ostacolerebbe l'attraversamento tra calciatori e club e il calcolo di cammini minimi. Operazioni che motivano la scelta: Motiva \`OP3\` (valutazione nel club) e \`OP7\` (\`shortestPath\` tra calciatori tramite i club attraversati). Rischio al crescere dei dati (supernodi): \`:Club\` e \`:Player\` concentrano molti archi (\`TRANSFERRED\_TO\` e \`VALUED\_AT\` includono più record storici per coppia); filtrare su \`club\_id\` e \`player\_id\`. |
| :---- |

**Corrispondenza tra i modelli:**

| Elemento MongoDB | Elemento Neo4j | Cosa cambia |
| :---- | :---- | :---- |
| Collezione \`Matches\` (\`game\_id\`, \`competition\_id\`, \`season\`, \`date\`) |  Nodo \`:Match\` \+ relazioni \`\[:HOME\_TEAM\]\`, \`\[:AWAY\_TEAM\]\`, \`\[:PLAYED\_AT\]\` |  Le squadre e l'impianto diventano nodi collegati tramite relazioni tipizzate anziché campi/sotto-documenti locali.  |
| Sotto-documenti \`Matches.home\_club\` / \`away\_club\`  | Relazioni \`(:Match)-\[:HOME\_TEAM\]-\>(:Club)\` e \`(:Match)-\[:AWAY\_TEAM\]-\>(:Club)\` | Si elimina la ripetizione dei dati del club per partita puntando direttamente al nodo \`:Club\`. |
| Array \`Matches.events\` | Relazione \`(:Player)-\[:EVENT\_IN\]-\>(:Match)\` | Gli eventi non restano annidati dentro il documento partita ma diventano archi navigabili dal giocatore alla gara. |
| Collezione \`Player\_Stats\` | Relazione \`(:Player)-\[:PLAYED\_IN\]-\>(:Match)\` | La collezione ponte N:M diventa una relazione diretta tra giocatore e partita con le metriche della prestazione. |
| Collezione \`players\` | Nodo \`:Player\` \+ relazioni \`\[:PLAYS\_FOR\]\`, \`\[:TRANSFERRED\_TO\]\`, \`\[:VALUED\_AT\]\` | I riferimenti al club e gli array storici si trasformano in archi tra \`:Player\` e \`:Club\`. |
| Array \`players.transfers\_history\` | Relazione \`(:Player)-\[:TRANSFERRED\_TO\]-\>(:Club)\` | Consente di percorrere i passaggi tra club e calcolare cammini/shortest path senza srotolare array. |
| Array \`players.market\_valuations\` | Relazione \`(:Player)-\[:VALUED\_AT\]-\>(:Club)\` | Permette di collegare le valutazioni ai club e filtrarle per società e periodo. |
| Collezione \`clubs\` e sotto-documento \`stadium\` | Nodi \`:Club\` e \`:Stadium\` \+ relazione \`\[:HAS\_STADIUM\]\` | Lo stadio viene estratto in un nodo dedicato per evitare duplicazioni e supportare query geografiche/sullo stadio. |

![Schema del modello a grafo](img/schema_grafo.png)

## 3\. Import

| Nodo/relazione | Numero di nodi/relazioni |
| :---- | :---- |
| Match (n) | 89346 |
| Player (n) | 88959 |
| Club (n) | 29128 |
| Stadium (n) | 3825 |
| PLAYS\_FOR (r) | 50150 |
| TRANSFERRED\_TO (r) | 475243 |
| VALUED\_AT (r) | 656301 |
| HAS\_STADIUM (r) | 2074 |
| HOME\_TEAM (r) | 87762 |
| AWAY\_TEAM (r) | 87986 |
| PLAYED\_AT (r) | 88716 |
| EVENT\_IN (r) | 1274469 |
| PLAYED\_IN (r) | 1894352 |

**Trasformazioni**: Le 4 collezioni iniziali MongoDB, trasferite in neo4j sono risultate in 4 nodi e 9 relazioni, con i nodi che derivano da: Matches, Players e Clubs e dalla proprietà di Clubs (clubs.stadium). La scelta di rendere club.stadiums un nodo a se stante è scaturita dalla possibilità di creare query aggregate e ramificate. Le relazioni derivano invece dalle proprietà di Player (profile.club\_id, transfer\_history, market\_valuations), Clubs (stadium), Matches (home\_club, away\_club, stadium, events) e dall’intera collezione Player\_Stats, che abbiamo scelto di rendere una relazione che associa le statistiche di ogni giocatore ad ogni match giocato

**Dati persi o duplicati**: Nessuno

## 4\. Vincoli e indici

**Vincoli definiti**: unicità su Player.player\_id, Club.club\_id, Match.game\_id e Stadium.name (equivalente all’unicità di \_id / game\_id in MongoDB). I vincoli UNIQUE in Neo4j creano anche l’indice di supporto usato da NodeUniqueIndexSeek / NodeIndexSeek.

Cosa garantiva \$jsonSchema e ora non è più garantito, **e come lo si compensa**: in MongoDB il \$jsonSchema imponeva required e additionalProperties, tipi/pattern sulle date, enum (position, foot, lineup\_type), range (height, capacity, fee\_eur, lat/lon, minuti/cartellini) e coerenza di sotto-documenti (bio, profile, stadium, events).

In Neo4j i vincoli creati garantiscono l’identità dei nodi (unicità degli id) e non la forma del documento (required annidati, enum, range, pattern). Compenso: controlli in fase di import/ETL e query di audit (`neo4j/schema/audit_checks_sez4_jsonSchema.cypher`), derivate dalle regole \$jsonSchema di HW1.

**Audit** (count violazioni):

| Check | Regola HW1 compensata | Violazioni |
| :---- | :---- | ---: |
| P1 | `full_name` obbligatorio / minLength | 39194 |
| P2 | `position` enum | 0 |
| P3 | `height_in_cm` range 140–230 | 0 |
| P4 | `foot` enum | 0 |
| C1 | `Club.name` obbligatorio | 0 |
| R2 | al più un `PLAYS_FOR` per Player | 0 |
| M1 | gol Match >= 0 | 0 |

P1 != 0: nodi `Player` "stub" creati da `EVENT_IN` / stats senza passare da `players.json` (solo `player_id`, senza `full_name`). Le altre regole restano soddisfatte anche se Neo4j non le impone da solo.

**Indici + PROFILE** sulle OP del gruppo (`neo4j/queries/`).

I vincoli UNIQUE (già in `constraints.cql`) forniscono gli indici di supporto per le OP ancorate all’id (OP1 `game_id`, OP3/OP6 `club_id`): PROFILE NodeByLabelScan → NodeUniqueIndexSeek.

Gli **indici secondari RANGE** (`neo4j/schema/indexes_secondary.cql`) non sono vincoli aggiuntivi: non impongono unicità. Ottimizzano i filtri su proprietà diverse dagli id (`competition_id`+`season`, `full_name`, `PLAYED_IN.club_id`). OP4 (geo `point.distance`) non ha un RANGE equality analogo: before = after.

| Indice | OP che lo usano | Neo4j Operatore prima → dopo | db hits prima → dopo | ms prima → dopo | File PROFILE |
| :---- | :---- | :---- | :---- | :---- | :---- |
| match\_id\_unique su Match(game\_id) | OP1 | NodeByLabelScan → NodeUniqueIndexSeek | 177924 → 7 | 238,6 → 1,5 | OP1\_before/after.txt |
| match\_comp\_season su Match(competition\_id, season) | OP2 | NodeByLabelScan → NodeIndexSeek | 209520 → 26411 | 128,2 → 11,2 | OP2\_before/after.txt |
| club\_id\_unique su Club(club\_id) | OP3 | NodeByLabelScan → NodeUniqueIndexSeek | 58772 → 508 | 29,3 → 1,0 | OP3\_before/after.txt |
| — (geo `point.distance`) | OP4 | RelTypeScan+Filter → uguale | 31347 → 31347 | 36,3 → 36,3 | OP4\_before/after.txt |
| played\_in\_club\_id su PLAYED\_IN(club\_id) | OP5 | Expand+Filter → DirectedRelationshipIndexSeek | 7775794 → 615498 | 2454,9 → 296,8 | OP5\_before/after.txt |
| club\_id\_unique su Club(club\_id) | OP6 | RelTypeScan → NodeUniqueIndexSeek | 28516 → 22306 | 59,1 → 12,0 | OP6\_before/after.txt |
| player\_full\_name su Player(full\_name) | OP7 | NodeByLabelScan → MultiNodeIndexSeek | 279044 → 54 | 128,0 → 5,8 | OP7\_before/after.txt |

File: `neo4j/schema/constraints.cql`, `neo4j/schema/indexes_secondary.cql`.

 
## 5\. Query in Cypher

I file delle operazioni si trovano nella cartella : “\\homework2”

| OP | File MongoDB  (\\mongodb ) | File Cypher (\\neo4j\\queries ) | Più semplice da scrivere e perché  |
| :---- | :---- | :---- | :---- |
|  OP3 |  OP3\_pipeline\_A .js |  OP3\_top\_peak\_club .cql | **MongoDB**, perché il dato è già denormalizzato nel documento players e basta filtrare un campo  piatto senza attraversare relazioni.  |
| OP6 | op6\_top\_scorers\_stadium.js | op6\_top\_scorers\_stadium.cql  | **Cypher**,  perché esprime i 3 salti (Club → Stadium ← Match ← Player) in un unico pattern lineare invece di concatenare più \$lookup e \$unwind.  |
| OP7 | op7\_shortest\_path.js  | op7\_shortest\_path.cql  | **Cypher**, perché shortestPath è nativo e restituisce direttamente nodi e archi del cammino minimo, mentre \$graphLookup in MongoDB non ricostruisce facilmente il percorso completo.  |

 

## 6\. Analisi comparativa

### Somiglianze

* Sia in MongoDB che in Neo4j è possibile creare indici per ottimizzare le query e testare l’output, per poi confrontarlo prima e dopo l’inserimento degli indici  
* entrambi sono schema-less, il che garantisce una gestione ottimale degli attributi opzionali che appaiono con il valore “null”

### Differenze

* in neo4j non è possibile impostare vincoli di range \[da-a\], come era possibile fare per i jsonSchema su mongodb  
* le nuove operazioni in neo4j (che sfruttano lo shortest path, cammini tra entità) permettono ad ogni nodo di mantenere puntatori fisici agli archi adiacenti, rendendo il costo della query proporzionale solo al sottografo locale esaminato. In mongodb le stesse operazioni sarebbero molto più computazionalmente dispendiose, richiedendo \$lookup massicci su un’enorme quantità di dati  
* le relazioni 1-N che su mongodb apparivano come array di record (sotto documenti), in neo4j appaiono come semplici relazioni. Ad esempio gli eventi e i club home e away dei match  
* player\_stats in mongodb è una collezione che lega le statistiche di un calciatore ad una partita. In neo4j è una semplice relazione tra la partita e il calciatore  
* il nodo “stadium” in neo4j con le relazioni che lo legano a Club e a Player, in mongodb appare come un array annidato di informazioni

### Esempi

```json
{
"_id": 6195,
"name": "SSC Napoli",
"competition_id": "IT1",
"current_coach": "Massimiliano Allegri",
"stadium": { "name": "Diego Armando Maradona", "capacity": 54726 }
}
```

```json
{
"game_id": 4374019,
"season": 2024,
"stadium": "Giuseppe Meazza",
"home_club": { "club_id": 46, "name": "Inter Milan", "goals": 1, "manager_name": "Simone Inzaghi", "formation": "3-5-2 flat" },
"away_club": { "club_id": 6195, "name": "SSC Napoli", "goals": 1, "manager_name": "Antonio Conte", "formation": "4-3-3 Attacking" },
"events": [
{ "game_event_id": "cfc9784d09ac19ceef5002ebf9adf83c", "minute": 23, "type": "Goals", "club_id": 6195, "player_id": 315969 }
]
}
```

```json
{
"_id": 315969,
"full_name": "Scott McTominay",
"profile": {
"position": "Midfield",
"club_id": 6195,
"club_name": "SSC Napoli",
"peak_valuation_eur": 50000000
},
"market_valuations": [
{ "date": "2026-05-29", "value_eur": 40000000, "club_id": 6195 }
],
"transfers_history": [
{
"date": "2024-08-30", "season": "24/25",
"from_club_id": 985, "from_club_name": "Man Utd",
"to_club_id": 6195, "to_club_name": "Napoli",
"fee_eur": 30500000
}
]
}
```

![Schema del modello a grafo](img/grafo_esempio.png)

### Vantaggi e limiti

* neo4j preferibile su operazioni che coinvolgono più dati da più nodi diversi, che in mongodb si tradurrebbe in \$lookup tra tante collezioni. Questo per diminuire il carico computazionale e la velocità di esecuzione. Ad esempio per le nuove OP5,OP6,OP7 definite nel workload  
* mongoDB preferibile per pura visualizzazione dei dati. L’interfaccia tabellare o a griglia è più pulita rispetto a quella basata su grafi. Ad esempio per visualizzare un tabellino gara completo con i rispettivi eventi

### Prestazioni delle query

* Sulle interrogazioni lineari (es. OP2), la sintassi dichiarativa di Cypher e l’Aggregation Pipeline di MongoDB presentano un uguale livello di complessità. Viceversa, nelle operazioni relazionali complesse (OP5–OP7), il pattern matching nativo di Cypher riduce la complessità del codice rispetto alle catene di $lookup, $unwind e $graphLookup necessarie sul modello documentale.  
* Neo4j beneficia dell’Index-Free Adjacency: individuato il nodo radice tramite indice, la latenza dipende unicamente dal grado locale del sottografo attraversato, evitando i costosi join imposti da MongoDB su collezioni grandi come player_stats.  
* MongoDB ottimizza le operazioni di I/O nella lettura di singoli documenti annidati, ma richiede maggiore spazio di archiviazione per i dati denormalizzati e allocazioni di memoria più elevate durante le aggregazioni su array. Neo4j elimina tali ridondanze mantenendo i puntatori diretti nella cache, pur richiedendo il filtraggio dei supernodi per contenere il consumo di CPU dovuto all’espansione multipla dei cammini.  


### Un'idea diffusa smentita o ridimensionata dai nostri dati

Durante il passaggio dai documenti ai grafi in Neo4j, si è voluto inizialmente optare per importare le market\_valutations come array per singolo nodo Player, per ottimizzare le query relative al calciomercato. Questa idea è stata smentita poiché, a causa dell’embedding nei nodi Player, la complessità nella risoluzione di query è esplosa. Ciò ha portato alla modellazione di market\_valuations come archi tra Player e Club.

## 7\. Riflessione critica e uso dell'AI

### Parti in cui è stata usata l'AI

L’AI è stata utilizzata per coordinare la scrittura delle query di import dei dati, definendo correzioni e stilando varie alternative di implementazione. È stata utile per il setting dei file apoc durante la fase di import e per la scrittura di una parte delle query in Cypher, oltre che per il coordinamento della scrittura delle alternative scartate nella modellazione a grafo

### Un suggerimento rifiutato e perché

Il nodo “Stadium” da noi creato e configurato è stato invece proposto dalla AI come semplice proprietà annidata dei “Club”. Questo avrebbe garantito una lettura meno ramificata e più diretta delle proprietà degli stadi appartenuti ai Club e in cui hanno giocato i vari calciatori, ma il nostro metodo di implementazione garantisce una maggiore capacità di esplorare cammini multi-hop e sfruttare direttamente l'attraversamento degli archi, anziché ricorrere a filtri e confronti su stringhe ripetute

### Cosa cambieremmo nel modello MongoDB dell'homework 1

Non sussiste alcun motivo per modificare il modello mongoDB rispetto al homework 1, se non di adattarlo nel passaggio da document-based a graph-based come già esplicato nella relazione