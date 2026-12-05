# README — Homework 1 MongoDB

Gruppo 8 (D14S) – Sottogruppo *McTominay* (Componenti: Castellano Bruno, Vincenzo Vitolo)  

Questa guida permette di eseguire, in maniera ordinata e sequenziale, il flusso di operazioni per configurare e testare il database sviluppato in maniera completa, partendo dai file json delle collezioni, per poi configurarli e testarli in modo esaustivo.

## 1. Import delle collezioni finali (Matches e Player_Stats)

* Dalla cartella `/sample`, prelevare i file json delle due collezioni principali ed importarle su MongoDB Compass in due collezioni di un’istanza Database istanziata; in alternativa, prepararsi ad utilizzarle via mongosh

I record presenti sono stati già puliti e normalizzati grazie alle pipeline e processi ETL di ottimizzazione, partendo dalle collezioni raw iniziali

## 2. Schema validation

* Dalla cartella `/schema`, eseguire i due comandi presenti nei rispettivi due file `matches_validator.js` e `player_stats_validator.js` per applicare tutti i limiti di inserimento necessari

I validatori jsonSchema possono essere eseguiti direttamente tramite mongosh oppure copiando ed incollando il solo blocco `$jsonSchema` nella sezione `Validator` di MongoDB Compass

## 3. Creazione indici

* Dalla cartella `/indexes`, eseguire tramite mongosh lo script di creazione degli indici delle due collezioni direttamente da mongosh. Lo script in questione è `createIndexes.js`

Lo script presente nella stessa cartella chiamato `raw_indexes` è stato utile per creare gli indici delle collezioni raw per effettuare le pipeline di aggregazione per creare le collezioni finali senza crash, tuttavia, per effettuare i test sono irrilevanti, in quanto i file json delle due collezioni finali e la creazione dei loro indici è sufficiente

## 4. Test di inserimento non valido (`jsonSchema`)

* Dalla cartella `/schema`, prelevare ed eseguire tramite mongosh i due script chiamati `matches_invalid_insert.js` e `player_stats_invalid_insert.js`, che restituiranno un messaggio di errore di inserimento per via dei vincoli di schema (prima impostati) che violano

## 5. Test operazioni CRUD

* Dalla cartella `/crud`, eseguire tramite mongosh in ordine: OP5 di inserimento o upsert (`op5_insert_match.js` oppure `op5_napoli_matches_upsert.js`), OP1–OP3 (`read`), OP4 (`update live/VAR`), OP6 (`read aggregation`) e infine OP5 di eliminazione (`op5_delete_test_match.js`). In ogni caso, le operazioni CRUD funzioneranno anche invertendo qualche ordine, essendo sintatticamente corrette e testate

Queste operazioni CRUD coprono tutte le principali interrogazioni al database che si possono effettuare in base alle operazioni definite

## 6. Test queries e aggregation

* Dalla cartella `/queries`, eseguire tutti e 6 gli script presenti in mongosh, che interrogano il database sia in maniera diretta con ricerche dettagliate (queries) sia in maniera analitica e procedurale tramite pipeline di stage (pipeline)

## 7. Verifica dei tempi di esecuzione

* Nella cartella `/explain` ci sono le cartelle `/prima` e `/dopo`, che indicano, rispettivamente, il raw output di explain di alcune queries testate prima e dopo l’inserimento degli indici per la collezione su cui sono state effettuate e a cui fanno riferimento  
* Per testare e visualizzare quegli stessi output di explain, le query di riferimento sono le seguenti:  
  * `op1_game_id: { game_id: 2478605 }`   
  * `op2_esr_player_date_season: { player_id: 502670, goals: {$gte: 1} } | sort: {date: -1}`   
  * `op2_player_stats_game: { game_id : 2231978, player_id : 38004 }`   
  * `op3_esr_comp_date_season: { competition_id: "IT1", season: {$gte: 2020}} | sort: {date: -1}` 

## Step effettuati ma non testabili

Non è stato possibile caricare i file raw per problemi di memoria su github, per cui sono stati omessi dalla procedura standard appena elencata tutti i passaggi iniziali di pulizia dati, aggregazione, etl e test iniziali  
Tuttavia, le pipeline etl di aggregazione e configurazione sono presenti nella cartella `/import`, che contiene:

* I 4 file di `clean_raw_data_*.js` dedicati alle quattro collezioni di dati raw dalle quali siamo partiti per generare quelle finali. Questi script hanno reso possibile la modifica ai tipi dei dati, la conversione di dati mancanti (stringhe vuote) in `null` e altre operazioni di questo tipo  
* i 2 file di creation pipeline che contengono tutti gli stage di aggregazione eseguiti sui dati puliti ed ottimizzati per creare le due collezioni principali  
* un file `convertitore.py` che abbiamo usato originariamente per trasformare i file grezzi csv in json
