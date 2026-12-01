## Schema
Matches_Validator.js e Player_Stats_Validator.js sono pensati per essere avviati da mongosh  
altrimenti copiare solo il blocco {$jsonSchema{}} ed incollarlo nella sezione "Validation" di MongoDB Compass  

## Indexes
createIndexes.js è pensato per essere eseguito tramite mongosh per creare tutti gli indici delle collezion in un colpo solo  
gli indici sono stati creati originariamente su MongoDB Compassa nella sezione "Indexes"  
### Queries
op1_game_id: { game_id: 2478605 }  
op2_esr_player_date_season: { player_id: 502670, goals: {$gte: 1} } | sort: {date: -1}  
op2_player_stats_game: { game_id: 4635231 }  
op3_esr_comp_date_season: { competition_id: "IT1", season: {$gte: 2020}} | sort: {date: -1}  

## Import
la cartella "import" contiene il file che include i processi ETL che hanno reso possibile la trasformazione da csv a json delle collezioni originali

## Sample
i file sample sono stati ottenuti effettuando una operazione di aggregation con $sample  
tuttavia funziona alla perfezione anche il comando mostrato nella relazione: db.collection.aggregate([ { $sample: { size: 1000 } } ])

