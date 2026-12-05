# Here we Go — README

Componenti: **Carlo Longobardo**, **Alessandro Tedesco**  
Repo: [PW_DMS_Group-D14S](https://github.com/brunocast2003/PW_DMS_Group-D14S)  
Homework MongoDB — Data Management Systems

Questo README spiega **come eseguire tutto da zero, in ordine**, come richiesto dalla traccia.

---

## 0. Fonte dei dati

- Fonte: **Transfermarkt** (export CSV del dataset del corso / arricchito in preprocessing).
- Dominio: calciomercato e club dei principali campionati europei.
- Collezioni usate nell’applicazione:
  - `players` — anagrafica + array embed `market_valuations` e `transfers_history`
  - `clubs` — club + `squad_stats` + `stadium` (con coordinate / GeoJSON)

I documenti Mongo sono quelli denormalizzati del progetto (load da file JSON/JSONL preprocessati).  
Le scelte di preprocessing (correzione valori altezza players, correzione first name, correzione piade preferito players, coordinate città/stadi, GeoJSON) sono negli script `import/` e descritte in `RELAZIONE.md`.

---

## 1. Prerequisiti

- MongoDB in ascolto su `localhost:27017` (Docker)
- `mongosh`
- MongoDB Compass

Avvio esempio con Docker:

```bash
docker run -d --name herewego-mongo -p 27017:27017 mongo:latest
```

Apri la shell sul DB di lavoro:

```bash
mongosh "mongodb://localhost:27017/herewego"
```

---

## 2. Struttura della cartella (come da traccia)

```
Here we Go/
├── RELAZIONE.md      # relazione (template compilato)
├── README.md         # questo file: esecuzione da zero
├── import/           # import / preprocessing
├── schema/           # $jsonSchema + insert rifiutati + errori
├── crud/             # create / read / update / upsert / delete
├── indexes/          # creazione indici
├── explain/          # output explain() prima e dopo
├── queries/          # query find + pipeline aggregation
└── samples/          # campione documenti per collezione
```
---

## 3. Esecuzione da zero (ordine obbligatorio)

Eseguire i comandi dalla cartella `Here we Go/`.

### Passo A — Import / preprocessing

1. Caricare nel database `herewego` le collezioni `players` e `clubs`  
   (documenti già modellati per Mongo; se usate Compass: Import JSON dai vostri file di load).

2. Applicare i fix GeoJSON di preprocessing:

```bash
mongosh "mongodb://localhost:27017/herewego" import/fix_coordinate_city_birth.js
mongosh "mongodb://localhost:27017/herewego" import/fix_coordinate_stadium_location.js
```

### Passo B — Validatori (`schema/`)

Si può fare da terminale **oppure** da MongoDB Compass. L’importante è applicare il `$jsonSchema` alle collezioni.


#### MongoDB Compass 

1. Apri Compass e connettiti a `mongodb://localhost:27017`
2. Seleziona il database `herewego`
3. Apri la collection `players` → tab **Validation**
4. Imposta validazione in modalità errore (equivalente a `validationAction: "error"`)
5. Incolla **solo** l’oggetto `$jsonSchema` preso da `schema/playersValidator.js`  
   (cioè il contenuto di `$jsonSchema: { ... }`, **senza** `db.createCollection(...)`)
6. Salva / Update
7. Ripeti per `clubs` con lo schema di `schema/clubsValidator.js`
8. Verifica: tab **Mongosh** in Compass, esegui `Invalid_Insert_Players.js` e `Invalid_Insert_Clubs.js`  
   → deve comparire `Document failed validation`

Messaggi di errore salvati in:

- `schema/error_message_player_insert.txt`
- `schema/error_message_club_insert.txt`

### Passo C — CRUD (`crud/`)

Eseguire, nell’ordine che preferite per demo, gli script legati alle OP:

```bash
mongosh "mongodb://localhost:27017/herewego" crud/create_player.js
mongosh "mongodb://localhost:27017/herewego" crud/op1_read_transfers.js
mongosh "mongodb://localhost:27017/herewego" crud/op2_read_peak_by_club.js
mongosh "mongodb://localhost:27017/herewego" crud/op3_geo_near.js
mongosh "mongodb://localhost:27017/herewego" crud/op4_update_career.js
mongosh "mongodb://localhost:27017/herewego" crud/op4_update_carrer_UPSERT.js
mongosh "mongodb://localhost:27017/herewego" crud/op5_read_clubs_by_competition.js
mongosh "mongodb://localhost:27017/herewego" crud/op6_giocatori_scadenza.js
mongosh "mongodb://localhost:27017/herewego" crud/op7_giocatori_giovani.js
mongosh "mongodb://localhost:27017/herewego" crud/delete_player.js
```

Coprono: insert, find, update con `$push` su array, **upsert**, delete.

### Passo D — Indici (`indexes/`) **dopo** aver salvato gli explain “prima”

Per ogni indice rilevante:

1. Eseguire la query/OP **senza** indice e salvare `explain("executionStats")` in `explain/*_before.json`
2. Creare gli indici:

```bash
mongosh "mongodb://localhost:27017/herewego" indexes/create_indexes.js
```

3. Rieseguire la stessa query e salvare `explain/*_after.json`

I file già prodotti sono in `explain/`.

### Passo E — Query e aggregation (`queries/`)

Query find (operatori diversi: confronto, logici, array, proiezione, sort, limit):

```bash
mongosh "mongodb://localhost:27017/herewego" queries/query1_comparison_projection.js
mongosh "mongodb://localhost:27017/herewego" queries/query2_logical_sort_limit.js
mongosh "mongodb://localhost:27017/herewego" queries/query3_array_elemMatch.js
```

Pipeline:

```bash
mongosh "mongodb://localhost:27017/herewego" queries/pipeline_A.js
mongosh "mongodb://localhost:27017/herewego" queries/pipeline_B.js
mongosh "mongodb://localhost:27017/herewego" queries/pipeline_C.js
```

### Passo F — Sample 1000 documenti / collezione (`samples/`)

In `mongosh`:

```javascript
// players
db.players.aggregate([{ $sample: { size: 1000 } }])

// clubs (se <1000, esportare tutti)
db.clubs.aggregate([{ $sample: { size: 1000 } }])
```

Campioni già presenti:

- `samples/sample_players.json`
- `samples/sample_Clubs.json`

### Passo G — `stats()` (richiesto in consegna)

```javascript
db.players.stats()
db.clubs.stats()
```

Salvare gli output (o screenshot) insieme agli explain per la discussione orale.

---

## 4. Cosa mostrare all’orale

- DB completo in esecuzione sul proprio PC  
- Collezioni popolate  
- Almeno un explain prima/dopo indice  
- Un insert rifiutato dal validator  
- Una query e una pipeline  

---

## 5. Relazione

Tutte le giustificazioni di modellazione, indici, CRUD e AI sono in:

`RELAZIONE.md`
