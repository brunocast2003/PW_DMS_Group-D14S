# Neo4j HW2 – Sezione 4 (Vincoli e indici) — guida passo passo

Questa guida riproduce **esattamente** i passaggi eseguiti su Neo4j Desktop per la sezione 4 della relazione.

- **Database:** `dms` (non usare `system` né il DB di default se diverso)
- **Istanza Desktop:** `nome`
- **URI tipico:** `neo4j://127.0.0.1:7687`
- **Autore §4:** Carlo Longobardo

Relazione compilata (§4, solo locale / non su git): `homework2/Relazione_DMS_PW_gruppo8_D14S_sez4_v5.docx`

---

## Indice dei passaggi

1. [Preparare Neo4j Desktop e i file](#1-preparare-neo4j-desktop-e-i-file)
2. [Creare i primi vincoli UNIQUE](#2-creare-i-primi-vincoli-unique)
3. [Importare Club da JSON](#3-importare-club-da-json)
4. [Importare Player da JSON](#4-importare-player-da-json)
5. [PROFILE + indice OP3 (`Player.club_id`)](#5-profile--indice-op3)
6. [PROFILE + indice OP5 / OP16 (`Player.full_name`)](#6-profile--indice-op5--op16)
7. [PROFILE + indice OP4 (`Club.competition_id`)](#7-profile--indice-op4)
8. [Importare Match da CSV](#8-importare-match-da-csv)
9. [PROFILE + vincolo/indice OP1 (`Match.game_id`)](#9-profile--vincoloindice-op1)
10. [PROFILE + indice OP2 (`Match.competition_id, season`)](#10-profile--indice-op2)
11. [PROFILE + indice OP6 (`Club.name`)](#11-profile--indice-op6)
12. [Importare Appearances (4ª collezione → `APPEARED_IN`)](#12-importare-appearances)
13. [Query di audit (compenso `$jsonSchema`)](#13-query-di-audit)
14. [Cosa annotare nella relazione Word](#14-cosa-annotare-nella-relazione-word)

**Regola importante:** dopo ogni `CREATE INDEX` / `CONSTRAINT` **non eliminare** nulla. Gli indici restano nello schema. I PROFILE “prima” vanno fatti **sempre prima** di creare l’indice di quell’OP.

**Come salvare un PROFILE:** dopo il Run, copia l’intera tabella del piano (o “Export”) in un file di testo sotto `homework2/neo4j/profile/` con il nome indicato (es. `OP3_before.txt`).

---

## Struttura file nel repo

```
homework2/neo4j/
├── README.md
├── schema/
│   ├── constraints.cypher
│   ├── indexes.cypher
│   └── audit_checks.cypher
└── profile/
    ├── OP1_before.txt / OP1_after.txt
    ├── OP2_before.txt / OP2_after.txt
    ├── OP3_before.txt / OP3_after.txt
    ├── OP4_before.txt / OP4_after.txt
    ├── OP5_before.txt / OP5_after.txt
    ├── OP6_before.txt / OP6_after.txt
    └── OP16_before.txt / OP16_after.txt
```

---

## 1. Preparare Neo4j Desktop e i file

### 1.1 Avvio

1. Apri **Neo4j Desktop**.
2. Avvia l’istanza (stato **RUNNING**).
3. Apri **Query** / Browser.
4. In alto seleziona il database **`dms`**.
5. Se il DB è nuovo/vuoto, ok. Se vuoi ripartire da zero:

```cypher
MATCH (n) DETACH DELETE n;
```

(attenzione: cancella tutto il grafo su `dms`)

### 1.2 Cartella `import` del DBMS

Neo4j legge i file solo da:

```text
C:\Users\carlo\.Neo4jDesktop2\Data\dbmss\dbms-3da70d19-0914-40a1-b049-a58f81bdfe2e\import\
```

(Se il tuo `dbms-...` è diverso, apri la cartella **import** dell’istanza da Desktop → Open folder.)

Copia lì questi file (nomi esatti):

| File | Contenuto | Collezione Mongo HW1 |
|------|-----------|----------------------|
| `clubs.json` | ~29128 club | `clubs` |
| `players.json` | ~50150 player | `players` |
| `matches.csv` | ~30000 partite | `Matches` |
| `appearances.csv` | ~150000 presenze | `Player_Stats` |

### 1.3 Verificare APOC

```cypher
RETURN apoc.version() AS apoc;
```

Deve restituire una versione (es. `2026.10.2`).  
Se fallisce: in Desktop → Plugins → installa/abilita **APOC**, riavvia l’istanza. In `conf/apoc.conf` deve esserci:

```text
apoc.import.file.enabled=true
apoc.import.file.use_neo4j_config=true
```

---

## 2. Creare i primi vincoli UNIQUE

Esegui **una istruzione alla volta** (o lo script `schema/constraints.cypher` per le prime due).

```cypher
CREATE CONSTRAINT player_id_unique IF NOT EXISTS
FOR (p:Player) REQUIRE p.player_id IS UNIQUE;
```

```cypher
CREATE CONSTRAINT club_id_unique IF NOT EXISTS
FOR (c:Club) REQUIRE c.club_id IS UNIQUE;
```

Verifica:

```cypher
SHOW CONSTRAINTS;
```

Devono comparire almeno `player_id_unique` e `club_id_unique`.

**Nota:** il vincolo su `Match.game_id` si crea **più avanti** (passo 9), dopo il PROFILE “prima” di OP1, altrimenti non vedi il `NodeByLabelScan`.

### Testo relazione — confronto `$jsonSchema`

In MongoDB (HW1) il `$jsonSchema` imponeva required, enum, range, pattern, `additionalProperties: false`.  
In Neo4j i vincoli UNIQUE garantiscono soprattutto l’**identità** dei nodi.  
Compenso: controlli in import + query in `schema/audit_checks.cypher` (passo 13).

---

## 3. Importare Club da JSON

Incolla **tutto** il blocco e Run (può richiedere qualche secondo):

```cypher
CALL apoc.periodic.iterate(
  "CALL apoc.load.json('file:///clubs.json') YIELD value RETURN value",
  "
  MERGE (c:Club {club_id: toInteger(value._id)})
  SET c.name = value.name,
      c.competition_id = value.competition_id,
      c.market_value_eur = value.market_value_eur,
      c.stadium_name = value.stadium.name,
      c.stadium_capacity = value.stadium.capacity,
      c.lon = CASE WHEN value.stadium.location IS NULL THEN null
               ELSE value.stadium.location.coordinates[0] END,
      c.lat = CASE WHEN value.stadium.location IS NULL THEN null
               ELSE value.stadium.location.coordinates[1] END,
      c.squad_size = value.squad_stats.squad_size,
      c.average_age = value.squad_stats.average_age,
      c.foreigners_percentage = value.squad_stats.foreigners_percentage
  ",
  {batchSize:1000, parallel:false}
)
YIELD batches, total, errorMessages
RETURN batches, total, errorMessages;
```

Verifica:

```cypher
MATCH (c:Club) RETURN count(c) AS clubs;
```

Atteso: **~29128**

---

## 4. Importare Player da JSON

Può richiedere **alcuni minuti** (file ~200MB):

```cypher
CALL apoc.periodic.iterate(
  "CALL apoc.load.json('file:///players.json') YIELD value RETURN value",
  "
  MERGE (p:Player {player_id: toInteger(value._id)})
  SET p.full_name = value.full_name,
      p.date_of_birth = value.bio.date_of_birth,
      p.country_of_birth = value.bio.country_of_birth,
      p.citizenship = value.bio.citizenship,
      p.height_in_cm = value.bio.height_in_cm,
      p.foot = value.bio.foot,
      p.position = value.profile.position,
      p.sub_position = value.profile.sub_position,
      p.club_id = value.profile.club_id,
      p.contract_expires = value.profile.contract_expires,
      p.peak_valuation_eur = value.profile.peak_valuation_eur
  WITH p, value
  WHERE value.profile.club_id IS NOT NULL
  MERGE (c:Club {club_id: toInteger(value.profile.club_id)})
  MERGE (p)-[:CURRENTLY_AT]->(c)
  ",
  {batchSize:500, parallel:false}
)
YIELD batches, total, errorMessages
RETURN batches, total, errorMessages;
```

Verifica:

```cypher
MATCH (p:Player) RETURN count(p) AS players;
MATCH ()-[r:CURRENTLY_AT]->() RETURN count(r) AS links;
```

Atteso: **~50150** player.

Controllo label:

```cypher
MATCH (n)
RETURN labels(n)[0] AS label, count(*) AS n
ORDER BY n DESC;
```

---

## 5. PROFILE + indice OP3

**OP motivata:** OP3 — top valuation per club (filtro su `Player.club_id`).

### 5.1 PROFILE prima — salva come `profile/OP3_before.txt`

```cypher
PROFILE
MATCH (p:Player)
WHERE p.club_id = 6195
RETURN p.full_name, p.peak_valuation_eur
ORDER BY p.peak_valuation_eur DESC
LIMIT 5;
```

Cosa leggere nel piano:
- Operatore: **`NodeByLabelScan`** su `p:Player`
- Total DB hits: **100411**
- Time scan: **~93 ms**

### 5.2 Crea indice

```cypher
CREATE INDEX player_club_id IF NOT EXISTS
FOR (p:Player) ON (p.club_id);
```

```cypher
SHOW INDEXES;
```

Attendi `state = ONLINE` per `player_club_id`.

### 5.3 PROFILE dopo — salva come `profile/OP3_after.txt`

Stessa query del 5.1.

Atteso:
- Operatore: **`NodeIndexSeek`**
- Total DB hits: **209**
- Time: **~2 ms**
- Indexes Used: `player_club_id`

---

## 6. PROFILE + indice OP5 / OP16

**Stesso indice** `player_full_name`, due OP diverse in relazione (due righe):
- **OP5** — lookup del giocatore di partenza (compagni di squadra)
- **OP16** — lookup del giocatore di partenza (shortest path)

### 6.1 PROFILE prima — salva `OP5_before.txt` e `OP16_before.txt` (stesso output)

```cypher
PROFILE
MATCH (p:Player {full_name: 'Scott McTominay'})
RETURN p.player_id, p.full_name, p.club_id;
```

Atteso:
- **`NodeByLabelScan`**
- DB hits **100305**
- Time **~88 ms**

### 6.2 Crea indice

```cypher
CREATE INDEX player_full_name IF NOT EXISTS
FOR (p:Player) ON (p.full_name);
```

### 6.3 PROFILE dopo — salva `OP5_after.txt` e `OP16_after.txt`

Stessa query.

Atteso:
- **`NodeIndexSeek`**
- DB hits **4**
- Time **~0.5 ms**

---

## 7. PROFILE + indice OP4

**OP motivata:** OP4 — club di un campionato (densità / territorio).

### 7.1 PROFILE prima — `OP4_before.txt`

```cypher
PROFILE
MATCH (c:Club)
WHERE c.competition_id = 'IT1'
RETURN c.club_id, c.name, c.lon, c.lat
ORDER BY c.name;
```

Atteso:
- **`NodeByLabelScan`** su Club
- DB hits **31726**
- Time **~15 ms**

### 7.2 Crea indice

```cypher
CREATE INDEX club_competition_id IF NOT EXISTS
FOR (c:Club) ON (c.competition_id);
```

### 7.3 PROFILE dopo — `OP4_after.txt`

Stessa query.

Atteso:
- **`NodeIndexSeek`**
- DB hits **145**
- Time **~0.6 ms**

---

## 8. Importare Match da CSV

```cypher
:auto
LOAD CSV WITH HEADERS FROM 'file:///matches.csv' AS row
CALL {
  WITH row
  WITH row
  WHERE row.game_id IS NOT NULL AND trim(row.game_id) <> ''
  MERGE (m:Match {game_id: toInteger(row.game_id)})
  SET m.competition_id = row.competition_id,
      m.season = CASE WHEN row.season IS NULL OR trim(row.season) = '' THEN null ELSE toInteger(row.season) END,
      m.date = row.date,
      m.home_goals = CASE WHEN row.home_goals IS NULL OR trim(row.home_goals) = '' THEN null ELSE toInteger(row.home_goals) END,
      m.away_goals = CASE WHEN row.away_goals IS NULL OR trim(row.away_goals) = '' THEN null ELSE toInteger(row.away_goals) END,
      m.home_club_id = CASE WHEN row.home_club_id IS NULL OR trim(row.home_club_id) = '' THEN null ELSE toInteger(row.home_club_id) END,
      m.away_club_id = CASE WHEN row.away_club_id IS NULL OR trim(row.away_club_id) = '' THEN null ELSE toInteger(row.away_club_id) END
} IN TRANSACTIONS OF 2000 ROWS;
```

**Attenzione sintassi:** dentro `CALL { }` il primo `WITH row` è di import; il `WHERE` va su un **secondo** `WITH row`, altrimenti errore `invalid use of importing WITH`.

Deve esserci **`:auto`** all’inizio (obbligatorio con `IN TRANSACTIONS` in Browser).

Verifica:

```cypher
MATCH (m:Match) RETURN count(m) AS matches;
```

Atteso: **~30000**

---

## 9. PROFILE + vincolo/indice OP1

**OP motivata:** OP1 — lettura/aggiornamento partita per `game_id`.

### 9.1 PROFILE prima — `OP1_before.txt` (ancora senza vincolo su Match)

```cypher
PROFILE
MATCH (m:Match {game_id: 2478605})
RETURN m.game_id, m.competition_id, m.season, m.date, m.home_goals, m.away_goals;
```

Atteso:
- **`NodeByLabelScan`**
- DB hits **60006**
- Time **~27 ms**

### 9.2 Crea CONSTRAINT (crea anche l’indice UNIQUE)

```cypher
CREATE CONSTRAINT match_game_id_unique IF NOT EXISTS
FOR (m:Match) REQUIRE m.game_id IS UNIQUE;
```

### 9.3 PROFILE dopo — `OP1_after.txt`

Stessa query.

Atteso:
- **`NodeUniqueIndexSeek`**
- DB hits **7**
- Time **~0.9 ms**

---

## 10. PROFILE + indice OP2

**OP motivata:** OP2 — filtra partite per competizione/stagione (base classifica marcatori).

### 10.1 PROFILE prima — `OP2_before.txt`

```cypher
PROFILE
MATCH (m:Match)
WHERE m.competition_id = 'IT1' AND m.season >= 2020
RETURN count(m) AS matches;
```

Atteso:
- **`NodeByLabelScan`**
- DB hits **61901**
- Time **~54 ms**

Nota: in questo CSV le stagioni IT1 arrivano al **2016**, quindi il risultato può essere **0 righe**; il piano mostra comunque lo scan completo (utile per il confronto).

### 10.2 Crea indice composto

```cypher
CREATE INDEX match_comp_season IF NOT EXISTS
FOR (m:Match) ON (m.competition_id, m.season);
```

### 10.3 PROFILE dopo — `OP2_after.txt`

Stessa query.

Atteso:
- **`NodeIndexSeek`**
- DB hits **1**
- Time **~0.9 ms**

---

## 11. PROFILE + indice OP6

**OP motivata:** OP6 — lookup del club di partenza nella rete trasferimenti.

### 11.1 PROFILE prima — `OP6_before.txt`

```cypher
PROFILE
MATCH (c:Club {name: 'SSC Napoli'})
RETURN c.club_id, c.name, c.competition_id;
```

Atteso:
- **`NodeByLabelScan`**
- DB hits **58259**
- Time **~31 ms**

### 11.2 Crea indice

```cypher
CREATE INDEX club_name IF NOT EXISTS
FOR (c:Club) ON (c.name);
```

### 11.3 PROFILE dopo — `OP6_after.txt`

Stessa query.

Atteso:
- **`NodeIndexSeek`**
- DB hits **4**
- Time **~0.8 ms**

---

## 12. Importare Appearances

Equivalente della **4ª collezione** Mongo (`Player_Stats`).  
Non richiede di rifare i PROFILE precedenti.

```cypher
:auto
LOAD CSV WITH HEADERS FROM 'file:///appearances.csv' AS row
CALL {
  WITH row
  WITH row
  WHERE row.player_id IS NOT NULL AND trim(row.player_id) <> ''
    AND row.game_id IS NOT NULL AND trim(row.game_id) <> ''
  MATCH (p:Player {player_id: toInteger(row.player_id)})
  MATCH (m:Match {game_id: toInteger(row.game_id)})
  MERGE (p)-[r:APPEARED_IN]->(m)
  SET r.club_id = CASE WHEN row.club_id IS NULL OR trim(row.club_id) = '' THEN null ELSE toInteger(row.club_id) END,
      r.minutes_played = CASE WHEN row.minutes_played IS NULL OR trim(row.minutes_played) = '' THEN null ELSE toInteger(row.minutes_played) END,
      r.goals = CASE WHEN row.goals IS NULL OR trim(row.goals) = '' THEN null ELSE toInteger(row.goals) END,
      r.assists = CASE WHEN row.assists IS NULL OR trim(row.assists) = '' THEN null ELSE toInteger(row.assists) END,
      r.lineup_type = row.lineup_type
} IN TRANSACTIONS OF 5000 ROWS;
```

Verifica:

```cypher
MATCH ()-[r:APPEARED_IN]->() RETURN count(r) AS appearances;
```

Atteso: **150000**

Panoramica finale:

```cypher
MATCH (n)
RETURN labels(n)[0] AS label, count(*) AS n
ORDER BY n DESC;

MATCH ()-[r]->()
RETURN type(r) AS rel, count(*) AS n
ORDER BY n DESC;
```

Label attese: `Player`, `Club`, `Match`  
Relazioni attese: `CURRENTLY_AT`, `APPEARED_IN` (e altre se aggiunte in seguito)

---

## 13. Query di audit (compenso `$jsonSchema`)

File: `schema/audit_checks.cypher`.  
Eseguire **una query alla volta** su DB `dms` e annotare il `count`.

Queste query **non creano vincoli**: contano le violazioni di regole che in Mongo erano nel `$jsonSchema` e in Neo4j non sono più automatiche.

### 13.1 P1 — `full_name` obbligatorio / lunghezza minima

```cypher
MATCH (p:Player)
WHERE p.full_name IS NULL OR size(toString(p.full_name)) < 2
RETURN count(p) AS violations_full_name;
```

**Risultato misurato:** `0`

### 13.2 P2 — `position` enum

```cypher
MATCH (p:Player)
WHERE p.position IS NOT NULL
  AND NOT p.position IN ['Goalkeeper','Defender','Midfield','Attack','Missing']
RETURN count(p) AS violations_position_enum;
```

**Risultato misurato:** `0`

### 13.3 P3 — altezza 140–230

```cypher
MATCH (p:Player)
WHERE p.height_in_cm IS NOT NULL
  AND (p.height_in_cm < 140 OR p.height_in_cm > 230)
RETURN count(p) AS violations_height_range;
```

**Risultato misurato:** `0`

### 13.4 P4 — `foot` enum

```cypher
MATCH (p:Player)
WHERE p.foot IS NOT NULL
  AND NOT p.foot IN ['left','right','both']
RETURN count(p) AS violations_foot_enum;
```

**Risultato misurato:** `0`

### 13.5 C1 — nome club obbligatorio

```cypher
MATCH (c:Club)
WHERE c.name IS NULL OR size(toString(c.name)) < 2
RETURN count(c) AS violations_club_name;
```

**Risultato misurato:** `0`

### 13.6 R2 — coerenza `Player.club_id` ↔ `CURRENTLY_AT`

```cypher
MATCH (p:Player)
WHERE p.club_id IS NOT NULL
  AND NOT (p)-[:CURRENTLY_AT]->(:Club {club_id: p.club_id})
RETURN count(p) AS violations_player_club_link;
```

**Risultato misurato:** `0`

### 13.7 M1 — gol Match ≥ 0

```cypher
MATCH (m:Match)
WHERE (m.home_goals IS NOT NULL AND m.home_goals < 0)
   OR (m.away_goals IS NOT NULL AND m.away_goals < 0)
RETURN count(m) AS violations_match_goals;
```

**Risultato misurato:** `0`

### Riepilogo audit (eseguito su `dms`)

| Check | Cosa controlla | Violazioni |
|-------|----------------|------------|
| P1 | `full_name` | 0 |
| P2 | `position` enum | 0 |
| P3 | `height_in_cm` range | 0 |
| P4 | `foot` enum | 0 |
| C1 | `Club.name` | 0 |
| R2 | link `CURRENTLY_AT` | 0 |
| M1 | gol Match ≥ 0 | 0 |

Tutte a 0 è **normale**: i dati arrivano da HW1 già puliti; le audit dimostrano che le regole restano soddisfatte anche se Neo4j non le impone da solo.

---

## 14. Cosa annotare nella relazione Word

### Vincoli definiti
Unicità su `Player.player_id`, `Club.club_id`, `Match.game_id`.

### Confronto `$jsonSchema`
Testo in `Relazione_DMS_PW_gruppo8_D14S_sez4_v5.docx`, inclusa la frase sulle audit con **tutte le violazioni = 0** (passo 13).

### Tabella indici (valori misurati)

| Indice | OP | Operatore prima → dopo | db hits | ms | File PROFILE |
|--------|----|------------------------|---------|----|--------------|
| `match_game_id_unique` su `Match(game_id)` | OP1 | NodeByLabelScan → NodeUniqueIndexSeek | 60006 → 7 | ~27 → ~0.9 | OP1_before/after |
| `match_comp_season` su `Match(competition_id, season)` | OP2 | NodeByLabelScan → NodeIndexSeek | 61901 → 1 | ~54 → ~0.9 | OP2_before/after |
| `player_club_id` su `Player(club_id)` | OP3 | NodeByLabelScan → NodeIndexSeek | 100411 → 209 | ~93 → ~2 | OP3_before/after |
| `club_competition_id` su `Club(competition_id)` | OP4 | NodeByLabelScan → NodeIndexSeek | 31726 → 145 | ~15 → ~0.6 | OP4_before/after |
| `player_full_name` su `Player(full_name)` | OP5 | NodeByLabelScan → NodeIndexSeek | 100305 → 4 | ~88 → ~0.5 | OP5_before/after |
| `club_name` su `Club(name)` | OP6 | NodeByLabelScan → NodeIndexSeek | 58259 → 4 | ~31 → ~0.8 | OP6_before/after |
| `player_full_name` su `Player(full_name)` | OP16 | NodeByLabelScan → NodeIndexSeek | 100305 → 4 | ~88 → ~0.5 | OP16_before/after |

Script riassuntivi dello schema finale: `schema/constraints.cypher`, `schema/indexes.cypher`.

---
