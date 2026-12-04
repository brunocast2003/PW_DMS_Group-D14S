# Cartelle
## Crud
La cartella "crud" contiene una serie di possibili interrogazioni del database valide ed inerenti allo scopo per cui è progettato. Include inserimenti, modifiche, eliminazioni, upsert, ricerche, classificazioni, filtri  

## Explain
La cartella "explain" contiene l'output raw di 4 operazioni di explain, eseguite prima e dopo l'introduzione degli indici. Le queries su cui si basano gli output sono le seguenti:  
- op1_game_id: { game_id: 2478605 }  
- op2_esr_player_date_season: { player_id: 502670, goals: {$gte: 1} } | sort: {date: -1}  
- op2_player_stats_game: { game_id : 2231978, player_id : 38004 }  
- op3_esr_comp_date_season: { competition_id: "IT1", season: {$gte: 2020}} | sort: {date: -1}  

## Import
La cartella "import" contiene il file che include i processi ETL che hanno reso possibile la trasformazione da csv a json delle collezioni originali. Inoltre contiene lo script python che ha convertito le collezioni da csv a json  

## Indexes
createIndexes.js è pensato per essere eseguito tramite mongosh per creare tutti gli indici delle collezioni  
gli indici sono stati creati originariamente su MongoDB Compass nella sezione "Indexes"  

## Queries
La cartella "queries" contiene 3 query e 3 pipeline di aggregazione che sono state eseguite e validate. Rappresentano possibili interrogazioni al database, plausibili e utili  

## Sample
La cartella "sample" contiene i file sample che sono stati ottenuti effettuando una operazione di aggregazione con $sample su MongoDB Compass. Tuttavia funziona alla perfezione anche il comando mostrato nella relazione: db.collection.aggregate([ { $sample: { size: 1000 } } ])  

## Schema
La cartella "schema" contiene i file Matches_Validator.js e Player_Stats_Validator.js, pensati per essere avviati da mongosh per imporre tutti i vincoli di inserimento nelle collezioni rispettive già esistenti  
Alternativamente, copiare solo il blocco {$jsonSchema{...}} ed incollarlo nella sezione "Validation" di MongoDB Compass  
In entrambi i casi è necessario possedere le collezioni di riferimento