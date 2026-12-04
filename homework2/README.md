# Homework 2 – Neo4j unificato (D14S)

Unisce **Here we Go** (`players.json`, `clubs.json`) e **McTominay** (`McTomminay.Matches.json`, `McTomminay.Player_Stats.json`) in un grafo Neo4j e confronta con MongoDB.

## Struttura

```
homework1/Here we Go/     # HW1 invariato
homework1/McTominay/      # HW1 invariato
homework2/
├── RELAZIONE_HW2.md
├── README.md             # questo file
├── slides.pptx
├── diagrams/graph_model.mmd
├── mongodb/              # OP affiancate Mongo
└── neo4j/
    ├── import/
    │   ├── csv/          # generati dallo script
    │   ├── load_all.cypher
    │   └── scripts/
    │       ├── export_csv_from_json.py
    │       └── load_via_driver.py
    ├── schema/
    │   ├── constraints.cypher
    │   └── indexes.cypher
    ├── queries/          # OP1…OP11 .cypher
    └── profile/          # PROFILE before/after + run_profile.py
```

## Prerequisiti

- Python 3.10+ con `pip install ijson neo4j`
- Docker con immagine `neo4j:5-community`
- JSON aggiornati (default: `C:\Users\carlo\Downloads\…`)
- Opzionale: MongoDB per rieseguire gli script in `mongodb/`

## Esecuzione da zero (in ordine)

### 1. Avvio Neo4j

```powershell
cd "…\PW_DMS_Group-D14S\homework2"
$csv = (Resolve-Path "neo4j\import\csv").Path
docker run -d --name d14s-neo4j -p 7474:7474 -p 7687:7687 `
  -e NEO4J_AUTH=neo4j/password123 `
  -v "${csv}:/var/lib/neo4j/import" `
  neo4j:5-community
```

Browser: http://localhost:7474 — user `neo4j` / password `password123`.

### 2. Export CSV dai JSON

```powershell
# Completo (lungo su Matches/Player_Stats):
python neo4j\import\scripts\export_csv_from_json.py

# Oppure sottoinsieme per lab/PROFILE:
$env:LIMIT_MATCHES="30000"
$env:LIMIT_STATS="150000"
python neo4j\import\scripts\export_csv_from_json.py
```

Override cartella dati: `$env:HW2_DATA_DIR="C:\path\to\json"`.

### 3. Load nel grafo

```powershell
$env:NEO4J_PASSWORD="password123"
python neo4j\import\scripts\load_via_driver.py
# I conteggi finiscono anche in neo4j/import/load_counts.txt se reindirizzati
```

### 4. PROFILE prima degli indici secondari

```powershell
python neo4j\profile\run_profile.py before
```

### 5. Indici

Eseguire in Neo4j Browser il contenuto di `neo4j/schema/indexes.cypher`.

### 6. PROFILE dopo

```powershell
python neo4j\profile\run_profile.py after
```

### 7. Query

Aprire i file in `neo4j/queries/` (Cypher) e `mongodb/` (Mongo).  
Parametri esempio usati: `player_id=88755`, `club_id=6195`, `season=2023` — sostituire se assenti nel sottoinsieme caricato.

## Credenziali di default lab

- URI: `bolt://localhost:7687`
- User: `neo4j`
- Password: `password123`
