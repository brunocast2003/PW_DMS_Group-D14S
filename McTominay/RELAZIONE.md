# Relazione \- McTominay

Componenti: \[Vincenzo Vitolo, IE22700311\] \[Bruno Castellano, IE22700269\]

# Dominio e Applicazione

L'applicazione progettata è una piattaforma di analisi statistica e consultazione calcistica rivolta a tifosi, giornalisti sportivi e match analyst. Il sistema consente di esplorare i tabellini dettagliati degli incontri professionistici (risultati, formazioni titolari e panchinari, minuti giocati, gol, assist, cartellini e cronaca minuto per minuto), filtrare i calendari per competizione e stagione e analizzare il rendimento storico dei singoli calciatori. Il database si basa su dati reali estratti dal sito Transfermarkt, integrando quattro fonti grezze (Games, Game\_Lineups, Game\_Events, Appearances) sottoposte a pulizia dei tipi e ristrutturazione. L'architettura finale prevede due collezioni: la prima, **Matches**, che rappresenta le informazioni generiche di una partita con tutti i suoi eventi caratteristici, composta da circa 89k di record, e **Player\_Stats**, che rappresenta l’insieme di tutte le statistiche di un certo giocatore in una determinata partita con circa 1.9M di record.

# 1\. Operazioni e workload

* **OP1: Consultazione di una partita completa**  
  * Tipo: lettura  
  * Frequenza: alta, poiché si giocano partite molto spesso ogni settimana in varie competizioni  
  * Dati coinvolti: eventi della partita,squadre partecipanti e risultato  
  * Campi di filtro o ordinamento: filtrati sul game\_id e ordinamento sui minuti del evento  
* **OP2: Storico presenze e rendimento generale di un calciatore**  
  * Tipo: lettura  
  * Frequenza: media, poiché deve essere possibile ricercare in qualsiasi momento informazioni e statistiche di un giocatore, anche se si effettua più in contesti più o meno specifici  
  * Dati coinvolti: statistiche di un calciatore in una determinata partita con minuti, gol, assist, cartellini e il suo ruolo nella partita (capitano, titolare o subentrante)  
  * Campi di filtro o ordinamento: filtro su player\_id e ordinamento sulla data  
* **OP3: Calendario e risultati di una competizione/stagione**  
  * Tipo: lettura  
  * Frequenza: media, poiché, similmente a quanto può avvenire per la ricerca delle statistiche di un calciatore, è un’operazione eseguita da persone professioniste e non, ma solo in contesti specifici  
  * Dati coinvolti: lista delle partite giocate in un determinato anno e/o competizione, con possibile focus sui risultati  
  * Campi di filtro o ordinamento: filtro su competition\_id o season e ordinamento sulla data  
* **OP4: Registrazione o rettifica VAR di un evento di una partita in corso o recente**  
  * Tipo: scrittura  
  * Frequenza: bassa, poiché sono eventi abbastanza rari e dati da circostanze particolari, che richiedono generalmente pochi interventi durante l’anno calcistico  
  * Dati coinvolti: array degli eventi di una partita, con focus su quello da verificare e modificare  
  * Campi di filtro o ordinamento: filtro su game\_id  
* **OP5: Inserimento, aggiornamento o eliminazione di una partita giocata**  
  * Tipo: scrittura  
  * Frequenza: alta, poiché si giocano partite quasi ogni giorno in varie competizioni  
  * Dati coinvolti: tutte le possibili informazioni di un match, a partire dal risultato, fino ad arrivare ai singoli eventi  
  * Campi di filtro o ordinamento: filtro su game\_id  
* **OP6: Classifica marcatori di una stagione**  
  * Tipo: lettura  
  * Frequenza: bassa, poiché, rispetto alle prestazioni generali o allo storico, risulta un dato meno pertinente per un match analyst, molto dipendente dalla stagione  
  * Dati coinvolti: lista di tutti i gol di un calciatore in una stagione precisa  
  * Campi di filtro o ordinamento: filtro su competition\_id, raggruppamento per player\_id e ordinamento per goal totali

# 2\. Modellazione dei documenti

relazione 1: Game \- Game\_Events  
cardinalità: 1 \- N  
scelta: embedding  
alternativa scartata: L'alternativa del referencing (collezione eventi separata) è stata scartata per evitare operazioni di lookup ad ogni caricamento della schermata della partita  
operazione che motivano la scelta: Gli eventi sono contenuto nell’array “events” di Matches e mostrati quando si effettua una OP1 di visualizzazione delle info di una partita  
rischio al crescere dei dati: basso, l’array degli eventi è limitato e contiene in media 30 elementi circa. È estremamente improbabile che superi la soglia massima di spazio disponibile  
esempio: 

| {   "game\_id": 1026846,   "competition\_id": "FIWC",   "home\_club": { "club\_id": 3449, "name": "Uruguay", "goals": 2 },   "away\_club": { "club\_id": 3589, "name": "South Korea", "goals": 1 },   "events": \[     {       "game\_event\_id": "dbb0d095a58423d8377d6b5b6b9f258f",       "minute": 8,       "type": "Goals",       "club\_id": 3449,       "player\_id": 44352,       "player\_assist\_id": 3408     },     {       "game\_event\_id": "71280d139049475e02eb7627897da117",       "minute": 38,       "type": "Cards",       "club\_id": 3589,       "player\_id": 27402     }   \] } |
| :---- |

\-----------------------------------------------------------------------------------------------  
relazione 2: Player \- Game  
cardinalità: N \- M  
scelta: referencing tramite game\_id e player\_id nella collezione dedicata Player\_Stats  
alternativa scartata: embedding dell'array delle formazioni e statistiche dentro Matches, scartata perché avrebbe reso pesanti i documenti partita e costretto OP2 (storico giocatore) e OP6 (classifica marcatori) a scansionare array annidati su 89.000 record  
operazione che motivano la scelta: OP2 ed OP6 che agiscono su caratteristiche mirate di un calciatore in una partita o nella sua carriera  
rischio al crescere dei dati: Player\_Stats cresce linearmente senza rischiare il limite di 16 MB ed elimina la duplicazione delle statistiche individuali tra collezioni  
esempio:

| {   "game\_id": 3229405,   "player\_id": 187587,   "player\_name": "Ante Rebić",   "club\_id": 5,   "date": "2020-02-17T00:00:00.000Z",   "lineup\_type": "starting\_lineup",   "position": "Left Winger",   "number": 18,   "minutes\_played": 88,   "goals": 1,   "assists": 0,   "yellow\_cards": 0,   "red\_cards": 0 } |
| :---- |

\-----------------------------------------------------------------------------------------------  
relazione 3: Player \- Game\_Events  
cardinalità: 1 \- N  
scelta: referencing  
alternativa scartata: embedding di nome e ruolo di ogni calciatore in ogni evento scartata per evitare ridondanze  
operazione che motivano la scelta: le OP1 e la OP4 possono mostrare gli eventi legati a specifici calciatori, i quali richiedono un riferimento diretto del loro id nell’evento in cui compaiono  
rischio al crescere dei dati: questa scelta garantisce proprio che si evitino ridondanze ed evita di propagare eventuali correzioni del nome giocatore su decine di eventi della stessa partita  
esempio:

| {   "game\_id": 3844761,   "events": \[     {       "game\_event\_id": "8637870438db5c80b2ce9ee1da3ed11a",       "minute": 36,       "type": "Goals",       "club\_id": 46,       "player\_id": 318528,       "player\_assist\_id": 668207     },     {       "game\_event\_id": "b756a262df5c15354c3f5c0f108a9492",       "minute": 67,       "type": "Substitutions",       "club\_id": 46,       "player\_id": 318528,       "player\_in\_id": 827734     }   \] } |
| :---- |

# 3\. Validazione dello schema

Collezione Matches:

* obbligo di inserire documenti oggetto in Matches (bson/json)  
* campi obbligatori: identificativo gara, competizione, stagione, data, sotto-documenti delle due squadre e array degli eventi (anche vuoto)  
* il tipo di competizione deve essere uno tra i possibili dell’enumerazione  
* season è un intero compreso nel range \[1900-2100\]  
* gli eventi devono essere array di elementi, possono essere vuoti

Collezione Player\_Stats:

* obbligo di inserire documenti oggetto in Player\_Stats (bson/json)  
* ogni record di presenza/statistica deve avere i riferimenti a partita, giocatore e club e tutte le metriche principali valorizzate  
* il numero della maglia è limitato nel range \[1-99\]  
* lineup\_type, se presente, limita lo schieramento dei calciatori ai soli titolari o subentranti

Entrambe le collezioni hanno vincoli generici di tipologia, che garantisce alle stringhe, numeri, date, id e array di apparire come tali, in maniera valida e non come tipi ambigui, oltre a garantire realismo di dati come il numero di cartellini o i minuti giocati

Esempio di inserimento rifiutato:

* schema/matches\_invalid\_insert.js  
  * stagione: intero inferiore a 1900  
  * data: in formato stringa e non BSON  
  * goals: valore intero negativo  
  * goals: valore mancante  
* schema/player\_stats\_invalid\_insert.js  
  * lineup\_type: valore non ammesso nell’enum  
  * number: supera il valore massimo (100)  
  * team\_captain: stringa invece di booleano  
  * minutes\_played: supera il valore massimo (130)  
  * yellow\_cards: supera il valore massimo (2)  
  * red\_cards: valore mancante

Vincolo NON imposto e motivo:

* Non è stato imposto minItems: 1 su events né campi obbligatori come stadium o player\_assist\_id; in quanto molte partite non hanno eventi registrati, stadio valorizzato o assist su gol/sostituzioni; imporli a priori vorrebbe dire falsificare o rendere ambigui i record stessi

# 4\. Operazioni CRUD

| Operazione | File | OP di riferimento |
| :---- | :---- | :---- |
| Create (inserimento nuova partita) | crud/op5\_insert\_match\_valid.js | OP5 |
| Read (tabellino gara \+ eventi) | crud/op1\_get\_match\_sheet\_valid.js | OP1 |
| Read (storico presenze calciatore) | crud/op2\_get\_player\_history\_valid.js | OP2 |
| Read (calendario e risultati delle ultime 15 giornate) | crud/op3\_calendar\_results\_valid.js | OP3 |
| Aggregation Read (classifica marcatori) | crud/op6\_top\_scorers\_valid.js | OP6 |
| Update (\$push / \$pull / \$inc live & VAR) | crud/op4\_live\_goal\_and\_var\_valid.js | OP4 |
| Upsert ({ upsert: true } statistiche giocatore) | crud/op5\_napoli\_matches\_upsert\_valid.js | OP5 |
| Delete (rimozione partita/statistiche di test) | crud/op5\_delete\_test\_match.js | OP5 |

**Coerenza dei dati duplicati:**  
I gol (e le statistiche di gara) compaiono sia su Matches (home\_club.goals / away\_club.goals e events) sia su Player\_Stats (goals, assists, minutes\_played, cartellini e player\_name). Quando una rettifica VAR (OP4) o un aggiornamento (OP5) modifica un gol o una statistica, l'applicazione coordina l'aggiornamento tramite game\_id (e player\_id) su entrambe le collezioni; eventuali rettifiche su campi anagrafici o denormalizzati richiedono un updateMany sulle occorrenze replicate.

# 5\. Indici con evidenza sperimentale

| Indice | OP servite | Stage prima → dopo | docsExamined prima → dopo | keysExamined | nReturned | ms prima → dopo | File explain |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| { game\_id: 1 } (unique) | OP1, OP4, OP5 ({ "game\_id": 2478605 }) | COLLSCAN → FETCH \+ IXSCAN | 88959 → 1 | 1 | 1 | 55 → 0 | explain/op1\_game\_id\_prima.json,  explain/op1\_game\_id\_dopo.json |
| { player\_id: 1, date: \-1, goals: \-1 } | OP2, OP6 ({ "player\_id": 56416, "goals": { "\$gte": 1 } } ).sort({date: \-1}) | COLLSCAN → FETCH \+ IXSCAN | 1894351→ 153 | 561 | 153 | 2152 → 50 | explain/op2\_esr\_player\_date\_goals\_prima.json, explain/op2\_esr\_player\_date\_goals\_dopo.json |
| { competition\_id: 1, date: \-1, season: 1 } | OP3, OP6 ({ "competition\_id": "IT1", "season": { "\$gte": 2020 }}) | COLLSCAN → FETCH \+ IXSCAN | 88959→ 2280 | 3096 | 2280 | 55 → 5 | explain/op3\_esr\_comp\_date\_season\_prima.json, explain/op3\_esr\_comp\_date\_season\_dopo.json |
| { game\_id: 1 } | OP1, OP4, OP6({ “game\_id” : 2231978, “player\_id” : 38004 }) | COLLSCAN → FETCH \+ IXSCAN | 1894351 → 1 | 1 | 1 | 256 → 0 | explain/op2\_player\_stats\_game\_prima.jsonexplain/op2\_player\_stats\_game\_dopo.json |

**Giustificazione indici (regola ESR) e indice scartato:**

* Indice univoco { game\_id: 1 } (***Matches***): Serve OP1 (lettura singolo tabellino gara), OP4 (rettifiche live/VAR su events e gol) e OP5 (inserimento/upsert su game\_id). Evita la scansione dell'intera collezione Matches (\~89.000 documenti) e garantisce l'unicità dell'identificativo partita. *(A supporto delle join di OP1 e OP6 è stato inoltre creato { game\_id: 1 } su Player\_Stats)*.  
* Indice composto ESR { player\_id: 1, date: \-1, goals: \-1 } (***Player\_Stats***): Ottimizza OP2 e OP6 sulla collezione più voluminosa (\~1,89 milioni di documenti) seguendo l'ordine ESR: *Equality* su player\_id, *Sort* su date: \-1 (elimina l'ordinamento in memoria) e *Range* su goals: \-1 (filtra direttamente sulle chiavi dell'indice, spiegando perché keysExamined \= 561 supera leggermente docsExamined \= 153).  
* Indice composto ESR { competition\_id: 1, date: \-1, season: 1 } (***Matches***): Ottimizza OP3 e OP6 applicando ESR: *Equality* su competition\_id, *Sort* su date: \-1 (restituisce le gare già ordinate cronologicamente senza SORT in memoria) e *Range* su season(filtrato direttamente sulle chiavi dell'indice prima del FETCH).  
* Indice semplice { game\_id: 1 } (***Player\_Stats***): Ottimizza OP1 (recupero formazioni e statistiche individuali di una singola gara), OP4 (aggiornamenti per partita) e OP6 (supportando il \$lookup da Matches su game\_id). Non è univoco poiché a ogni partita sono associate più presenze giocatore.  
* Indice scartato { yellow\_cards: 1 } (**Player\_Stats**): Scartato per bassissima selettività: su \~1,89 milioni di presenze assume quasi esclusivamente i valori 0 e 1, costringendo comunque a leggere centinaia di migliaia di documenti e introducendo un sovraccarico inutile sulle scritture senza ottimizzare le letture.

# 6\. Query e aggregation

## QUERY

1. **queries/q1\_find\_filter\_sort\_limit.js** \-\> Calcola le partite del Napoli (club\_id: 6195\) giocate sia in casa che in trasferta, in tutte le competizioni dal 2017 con almeno 40.000 spettatori e almeno 3 gol segnati da una delle due squadre. Restituisce le 10 partite più recenti (usati operatori logici \$and, \$gte, e limit);  
2. **queries/q2\_find\_elemmatch\_projection.js** \-\> Calcola tutte le partite casalinghe del Napoli nella stagione 2022 in cui Khvicha Kvaratskhelia (player\_id: 502670\) ha segnato almeno un gol (vincolato sullo stesso evento con \$elemMatch);  
3. **queries/q3\_find\_appearances\_in\_range.js** \-\> Calcola le presenze di un singolo giocatore del Napoli nel 2022 con \>= 75 minuti giocati e 1 o 2 cartellini gialli ottenuti (\$gte, \$lte, \$in)

## PIPELINE

1. **queries/agg1\_op6\_top\_scorer**: mostra la classifica marcatori della stagione 22/23  
   1. Stages: \$match ha selezionato le sole partite della stagione 22/23 \| \$lookup effettua un “join” su game\_id e filtra i goal positivi e i soli dati utili \| \$unwind trasforma l’array dei marcatori in singoli documenti e scarta le partite concluse 0-0 \| \$group raggruppa i calciatori per somma di goal e assist \| \$project nasconde \_id e corregge l’anno solare della stagione \| \$limit restituisce i primi 10 elementi  
   2. ordine: \$match al primo posto attiva l’indice ESR per filtrare meno campioni sulla totalità. \$lookup evito di caricare in memoria i giocatori che non hanno segnato. \$sort prima di \$limit mostra gli effettivi “top 10”  
2. **queries/agg2\_op2\_player\_carrer**: mostra le statistiche di un certo calciatore in tutte le competizioni in cui ha partecipato  
   1. Stages: \$match seleziona le presenze del giocatore specifico \| \$group raggruppa per torneo, calcola presenze totali, da titolare, minuti, goal, assist e cartellini \| \$project calcola media goal a partita e formatta i nomi dei campi \| \$sort ordina le partite dalla più alla meno giocata  
   2. ordine: \$match prima di \$group permette di sfruttare gli indici ESR per passare solo i record necessari e richiesti. \$group prima di \$project permette di calcolare la media di gol a partita solo dopo aver calcolato i gol totali per competizione  
3. **queries/agg3\_goals\_by\_half**: mostra i gol totali e il minuto medio di realizzazione per ognuno dei due tempi di gioco nella stagione 22/23  
   1. Stages: \$match seleziona solo i campioni della stagione indicata \| \$unwind genera un documento per ogni evento, eliminando l’array \| \$match mantiene solo gli eventi di tipo gol \| \$group divide gol tra primo e secondo tempo, calcolando il minuto medio \| \$project rinomina \_id in fase\_gara e arrotonda minuto\_medio a decimale \| \$sort ordina alfabeticamente i tempi di gioco  
   2. ordine: il primo \$match prima di \$unwind permette di limitare l’operazione a pochi elementi rispetto alla totalità. Il secondo \$match dopo \$unwind permette di eliminare eventi non rilevanti prima che \$group effettui i calcoli

# 7\. Riflessione critica e uso dell'AI

## Parti in cui è stata usata l’AI

L'utilizzo dell’AI ci ha permesso di sperimentare operazioni CRUD complesse ed è stata di aiuto per la modellazione e le progettazione di query e aggregation durante la fase di sviluppo dei processi ETL iniziali e di interrogazione del database. Ci ha aiutati a confrontare alcune tra le possibili implementazioni di scelta tra embedding e referencing. Inoltre, ha aiutato l’ottimizzazione e il testing degli schemi di validazione json.  
Suggerimenti rifiutati  
Partendo dalle 4 collezioni raw (games, game\_lineups, game\_events, appearnces), l’AI ha suggerito di raggruppare tutto in un’unica collezione Matches\_Final per semplificare le operazioni CRUD e di querying. Tuttavia, tale procedura è risultata in errori quando eseguita in Compass/mongosh, ha richiesto una pesante e complessa pipeline etl in Python ed è stato inoltre notato che la singola collezione non rispettava il vincolo di almeno una collezione con 100k documenti. Quindi è stato deciso di scartare tale suggerimento optando per l’aggregazione dichiarata nel punto 1 di Matches e Player\_Stats. Tale suddivisione ha permesso di avere una maggiore pulizia logica dell'aggregazione

## La decisione su cui siamo meno convinti

La scelta su cui nutriamo maggiori dubbi è aver mantenuto nell'array events di Matches soltanto gli identificativi numerici (player\_id, club\_id, player\_assist\_id) senza evidenziare i nomi di giocatori e club. Sebbene questa decisione mantenga compatti i documenti partita ed eviti ridondanze, rende meno immediata la lettura diretta di una partita completa, richiedendo un passaggio aggiuntivo su Player\_Stats per risolvere i nominativi