# Relazione – McTominay

**Componenti**: Vincenzo Vitolo (IE22700311), Bruno Castellano (IE22700269)

## Dominio e applicazione

L'applicazione progettata è una piattaforma di analisi statistica e consultazione calcistica rivolta a tifosi, giornalisti sportivi e match analyst. Il sistema consente di esplorare i tabellini dettagliati degli incontri professionistici (risultati, formazioni titolari e panchinari, minuti giocati, gol, assist, cartellini e cronaca minuto per minuto), filtrare i calendari per competizione e stagione e analizzare il rendimento storico dei singoli calciatori. Il database si basa su dati reali estratti da [Transfermarkt](https://www.transfermarkt.it/), integrando quattro fonti grezze (`Games`, `Game_Lineups`, `Game_Events`, `Appearances`) sottoposte a pulizia dei tipi e ristrutturazione. L'architettura finale prevede due collezioni: **`Matches`**, che rappresenta le informazioni generali di una partita con tutti i suoi eventi (circa 89k documenti), e **`Player_Stats`**, che rappresenta le statistiche di un giocatore in una determinata partita (circa 1,9M documenti).

## 1. Operazioni e workload

| OP | Operazione | Tipo | Frequenza e motivazione | Dati coinvolti | Filtro / ordinamento |
| :-- | :-- | :-- | :-- | :-- | :-- |
| OP1 | Consultazione di una partita completa | Lettura | Alta: si giocano partite molto spesso, ogni settimana, in varie competizioni | Eventi della partita, squadre partecipanti e risultato | Filtro su `game_id`, ordinamento sul `minute` degli eventi |
| OP2 | Storico presenze e rendimento generale di un calciatore | Lettura | Media: le statistiche di un giocatore devono essere consultabili in qualsiasi momento, ma in contesti più o meno specifici | Minuti, gol, assist, cartellini e ruolo nella partita (capitano, titolare o subentrante) | Filtro su `player_id`, ordinamento su `date` |
| OP3 | Calendario e risultati di una competizione/stagione | Lettura | Media: come OP2, è eseguita da professionisti e non, ma solo in contesti specifici | Partite giocate in una stagione e/o competizione, con possibile focus sui risultati | Filtro su `competition_id` o `season`, ordinamento su `date` |
| OP4 | Registrazione o rettifica VAR di un evento di una partita in corso o recente | Scrittura | Bassa: eventi rari, legati a circostanze particolari, che richiedono pochi interventi durante l'anno calcistico | Array `events` della partita, con focus sull'evento da verificare e modificare | Filtro su `game_id` |
| OP5 | Inserimento, aggiornamento o eliminazione di una partita giocata | Scrittura | Alta: si giocano partite quasi ogni giorno in varie competizioni | Tutte le informazioni di un match, dal risultato ai singoli eventi | Filtro su `game_id` |
| OP6 | Classifica marcatori di una stagione | Lettura | Bassa: rispetto alle prestazioni generali o allo storico è un dato meno pertinente per un match analyst, molto dipendente dalla stagione | Gol di ogni calciatore in una stagione precisa | Filtro su `competition_id`, raggruppamento per `player_id`, ordinamento per gol totali |

## 2. Modellazione dei documenti

### Relazione 1: `Game` – `Game_Events`

- **Cardinalità**: 1 – N
- **Scelta**: embedding (array `events` in `Matches`)
- **Alternativa scartata**: referencing (collezione eventi separata), scartato per evitare operazioni di lookup a ogni caricamento della schermata della partita.
- **Operazioni che motivano la scelta**: OP1, che mostra gli eventi contenuti nell'array `events` di `Matches` quando si visualizzano le informazioni di una partita.
- **Rischio al crescere dei dati**: basso; l'array degli eventi è limitato e contiene in media circa 30 elementi. È estremamente improbabile che superi la soglia massima di spazio disponibile per documento.
- **Esempio**:

```json
{
  "game_id": 1026846,
  "competition_id": "FIWC",
  "home_club": {
    "club_id": 3449,
    "name": "Uruguay",
    "goals": 2
  },
  "away_club": {
    "club_id": 3589,
    "name": "South Korea",
    "goals": 1
  },
  "events": [
    {
      "game_event_id": "dbb0d095a58423d8377d6b5b6b9f258f",
      "minute": 8,
      "type": "Goals",
      "club_id": 3449,
      "player_id": 44352,
      "player_assist_id": 3408
    },
    {
      "game_event_id": "71280d139049475e02eb7627897da117",
      "minute": 38,
      "type": "Cards",
      "club_id": 3589,
      "player_id": 27402
    }
  ]
}
```

---

### Relazione 2: `Player` – `Game`

- **Cardinalità**: N – M
- **Scelta**: referencing tramite `game_id` e `player_id` in `Player_Stats`
- **Alternativa scartata**: embedding dell'array delle formazioni e statistiche in `Matches`, scartato perché avrebbe appesantito i documenti partita e costretto OP2 (storico giocatore) e OP6 (classifica marcatori) a scansionare array annidati su 89.000 documenti.
- **Operazioni che motivano la scelta**: OP2 e OP6, che agiscono su caratteristiche mirate di un calciatore in una partita o nella sua carriera.
- **Rischio al crescere dei dati**: `Player_Stats` cresce linearmente senza rischiare il limite di 16 MB ed elimina la duplicazione delle statistiche individuali tra collezioni.
- **Esempio**:

```json
{
  "game_id": 3229405,
  "player_id": 187587,
  "player_name": "Ante Rebić",
  "club_id": 5,
  "date": "2020-02-17T00:00:00.000Z",
  "lineup_type": "starting_lineup",
  "position": "Left Winger",
  "number": 18,
  "minutes_played": 88,
  "goals": 1,
  "assists": 0,
  "yellow_cards": 0,
  "red_cards": 0
}
```

---

### Relazione 3: `Player` – `Game_Events`

- **Cardinalità**: 1 – N
- **Scelta**: referencing (`player_id`, `player_in_id`, `player_assist_id` negli eventi)
- **Alternativa scartata**: embedding di nome e ruolo di ogni calciatore in ogni evento, scartato per evitare ridondanze.
- **Operazioni che motivano la scelta**: OP1 e OP4 possono mostrare gli eventi legati a specifici calciatori, che richiedono un riferimento diretto al loro id nell'evento in cui compaiono.
- **Rischio al crescere dei dati**: la scelta evita ridondanze ed evita di propagare eventuali correzioni del nome giocatore su decine di eventi della stessa partita.
- **Esempio**:

```json
{
  "game_id": 3844761,
  "events": [
    {
      "game_event_id": "8637870438db5c80b2ce9ee1da3ed11a",
      "minute": 36,
      "type": "Goals",
      "club_id": 46,
      "player_id": 318528,
      "player_assist_id": 668207
    },
    {
      "game_event_id": "b756a262df5c15354c3f5c0f108a9492",
      "minute": 67,
      "type": "Substitutions",
      "club_id": 46,
      "player_id": 318528,
      "player_in_id": 827734
    }
  ]
}
```

## 3. Validazione dello schema

**`Matches`**

- Documenti di tipo `object`; obbligatori identificativo gara, competizione, stagione, data, sotto-documenti delle due squadre e array `events`.
- `competition_id` è una stringa non vuota; `season` è un intero nel range 1900–2100.
- `events` è un array, anche vuoto.

**`Player_Stats`**

- Documenti di tipo `object`; ogni presenza deve avere i riferimenti a partita, giocatore e club e tutte le metriche principali valorizzate.
- `number` è limitato al range 1–99.
- `lineup_type`, se presente, ammette solo titolari (`starting_lineup`) o subentranti (`substitutes`).

Entrambe le collezioni impongono vincoli di tipo (stringhe, numeri, date, id e array non ambigui) e di realismo (es. cartellini, minuti giocati).

**Esempi di inserimento rifiutato** (errore restituito: `MongoServerError: Document failed validation`, dettagli in `errInfo.details.schemaRulesNotSatisfied`):

- `schema/matches_invalid_insert.js`
  - `season: 1899`: inferiore al minimo 1900;
  - `date: "2026-12-01"`: stringa invece di `date` BSON;
  - `home_club.goals: -1`: intero negativo;
  - `away_club.goals`: campo obbligatorio mancante.
- `schema/player_stats_invalid_insert.js`
  - `lineup_type: "bench"`: valore non ammesso nell'enum;
  - `number: 100`: supera il massimo (99);
  - `team_captain: "true"`: stringa invece di booleano;
  - `minutes_played: 140`: supera il massimo (130);
  - `yellow_cards: 3`: supera il massimo (2);
  - `red_cards`: campo obbligatorio mancante.

**Vincolo NON imposto e motivo**: non è stato imposto `minItems: 1` su `events`, né l'obbligatorietà di campi come `stadium` o `player_assist_id`, perché molte partite non hanno eventi registrati, stadio valorizzato o assist su gol/sostituzioni; imporli a priori significherebbe falsificare o rendere ambigui i record stessi.

## 4. Operazioni CRUD

| Operazione | File | OP di riferimento |
| :-- | :-- | :-- |
| Create (inserimento nuova partita) | `crud/op5_insert_match.js` | OP5 |
| Read (tabellino gara + eventi) | `crud/op1_get_match_sheet.js` | OP1 |
| Read (storico presenze calciatore) | `crud/op2_get_player_history.js` | OP2 |
| Read (calendario e risultati, ultime 15 partite) | `crud/op3_calendar_results.js` | OP3 |
| Aggregation Read (classifica marcatori) | `crud/op6_top_scorers.js` | OP6 |
| Update (`$push` / `$pull` / `$inc` live e VAR) | `crud/op4_live_goal_and_var.js` | OP4 |
| Upsert (`{ upsert: true }` partite del Napoli) | `crud/op5_napoli_matches_upsert.js` | OP5 |
| Delete (rimozione partita/statistiche di test) | `crud/op5_delete_test_match.js` | OP5 |

**Coerenza dei dati duplicati**: i gol (e le statistiche di gara) compaiono sia in `Matches` (`home_club.goals`, `away_club.goals` ed `events`) sia in `Player_Stats` (`goals`, `assists`, `minutes_played`, cartellini e `player_name`). Quando una rettifica VAR (OP4) o un aggiornamento (OP5) modifica un gol o una statistica, l'applicazione coordina l'aggiornamento tramite `game_id` (e `player_id`) su entrambe le collezioni; eventuali rettifiche su campi anagrafici o denormalizzati richiedono un `updateMany` sulle occorrenze replicate.

## 5. Indici con evidenza sperimentale

Indici creati in `indexes/createIndexes.js`; output di explain in `explain/prima/` e `explain/dopo/`.

| Indice | OP servite (query di test) | Stage prima → dopo | docsExamined prima → dopo | keysExamined prima → dopo | nReturned prima → dopo | ms prima → dopo | File explain |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| `Matches { game_id: 1 }` (unique) | OP1, OP4, OP5 (`{ game_id: 2478605 }`) | `COLLSCAN` → n.d.* | 88958 → n.d.* | 0 → n.d.* | 1 → n.d.* | 94 → n.d.* | `explain/prima/op1_game_id_prima.json`, `explain/dopo/op1_game_id_dopo.json` |
| `Player_Stats { player_id: 1, date: -1, goals: -1 }` | OP2, OP6 (prima: `{ player_id: 502670, goals: { $gte: 1 } }` + `limit(10)`; dopo: `{ player_id: 56416, goals: { $gte: 1 } }` + `sort({ date: -1 })`) | `LIMIT` + `COLLSCAN` → `FETCH` + `IXSCAN` | 1162675 → 153 | 0 → 561 | 10 → 153 | 3140 → 50 | `explain/prima/op2_esr_player_date_goals_prima.json`, `explain/dopo/op2_esr_player_date_goals_dopo.json` |
| `Matches { competition_id: 1, date: -1, season: 1 }` | OP3, OP6 (`{ competition_id: "IT1", season: { $gte: 2020 } }`) | `COLLSCAN` → `FETCH` + `IXSCAN` | 88958 → 2280 | 0 → 3095 | 2280 → 2280 | 109 → 6 | `explain/prima/op3_esr_comp_date_season_prima.json`, `explain/dopo/op3_esr_comp_date_season_dopo.json` |
| `Player_Stats { game_id: 1 }` | OP1, OP4, OP6 (`{ game_id: 4635231 }` + `sort({ date: -1 })`) | `SORT` + `COLLSCAN` → `SORT` + `FETCH` + `IXSCAN` | 1894352 → 32 | 0 → 32 | 32 → 32 | 270 → 0 | `explain/prima/op2_player_stats_game_prima.json`, `explain/dopo/op2_player_stats_game_dopo.json` |

\* Il file `explain/dopo/op1_game_id_dopo.json` contiene l'explain della query OP3 (`{ competition_id: "IT1", season: { $gte: 2020 } }`, indice `competition_id_1_date_-1_season_1`), non della query su `game_id`: il valore "dopo" per questo indice non è quindi disponibile su disco.

**Giustificazione degli indici (regola ESR) e indice scartato**

- **Indice univoco `{ game_id: 1 }` (`Matches`)**: serve OP1 (lettura del singolo tabellino), OP4 (rettifiche live/VAR su `events` e gol) e OP5 (inserimento/upsert su `game_id`). Evita la scansione dell'intera collezione `Matches` (~89.000 documenti) e garantisce l'unicità dell'identificativo partita.
- **Indice composto ESR `{ player_id: 1, date: -1, goals: -1 }` (`Player_Stats`)**: ottimizza OP2 e OP6 sulla collezione più voluminosa (~1,89 milioni di documenti) seguendo l'ordine ESR: *Equality* su `player_id`, *Sort* su `date: -1` (elimina l'ordinamento in memoria) e *Range* su `goals: -1` (filtrato direttamente sulle chiavi dell'indice, il che spiega `keysExamined = 561` > `docsExamined = 153`).
- **Indice composto ESR `{ competition_id: 1, date: -1, season: 1 }` (`Matches`)**: ottimizza OP3 e OP6 applicando ESR: *Equality* su `competition_id`, *Sort* su `date: -1` (gare già ordinate cronologicamente, senza `SORT` in memoria) e *Range* su `season` (filtrato sulle chiavi dell'indice prima del `FETCH`).
- **Indice semplice `{ game_id: 1 }` (`Player_Stats`)**: ottimizza OP1 (formazioni e statistiche individuali di una gara), OP4 (aggiornamenti per partita) e OP6 (supporto al `$lookup` da `Matches` su `game_id`). Non è univoco, poiché a ogni partita sono associate più presenze.
- **Indice scartato `{ yellow_cards: 1 }` (`Player_Stats`)**: bassissima selettività; su ~1,89 milioni di presenze assume quasi esclusivamente i valori 0 e 1, costringendo comunque a leggere centinaia di migliaia di documenti e introducendo un sovraccarico inutile sulle scritture senza ottimizzare le letture.

## 6. Query e aggregation

### Query `find()`

1. `queries/q1_find_filter_sort_limit.js`: partite del Napoli (`club_id: 6195`), in casa e in trasferta, in tutte le competizioni dal 2017, con almeno 40.000 spettatori e almeno 3 gol segnati da una delle due squadre; restituisce le 10 più recenti (`$and`, `$or`, `$gte`, `sort()`, `limit()`).
2. `queries/q2_find_elemmatch_projection.js`: partite casalinghe del Napoli nella stagione 2022 in cui Khvicha Kvaratskhelia (`player_id: 502670`) ha segnato almeno un gol, con condizioni vincolate sullo stesso evento tramite `$elemMatch` e proiezione `events.$`.
3. `queries/q3_find_appearances_in_range.js`: presenze dei giocatori del Napoli (`club_id: 6195`) nel 2022 con almeno 75 minuti giocati e 1 o 2 cartellini gialli (`$gte`, `$lte`, `$in`).

### Pipeline di aggregation

**1. `queries/agg1_op6_top_scorer.js`**: classifica marcatori di Serie A (`IT1`) della stagione 22/23.

| Stage | Ruolo | L'ordine degli stage influisce sulle prestazioni? |
| :-- | :-- | :-- |
| `$match` | Seleziona le sole partite della stagione 22/23 | Sì: al primo posto sfrutta l'indice ESR e filtra pochi documenti rispetto alla totalità |
| `$lookup` | "Join" con `Player_Stats` su `game_id`, mantenendo solo i gol positivi e i dati utili | Sì: il filtro interno evita di caricare in memoria i giocatori che non hanno segnato |
| `$unwind` | Trasforma l'array dei marcatori in singoli documenti e scarta le partite concluse 0-0 | Sì: dopo `$match` e `$lookup` srotola solo i marcatori già filtrati |
| `$group` | Raggruppa i calciatori sommando gol e assist | Sì: aggrega solo i documenti già ridotti dagli stage precedenti |
| `$sort` | Ordina per gol e assist decrescenti | Sì: prima di `$limit` garantisce gli effettivi "top 10" |
| `$project` | Nasconde `_id` e corregge l'anno solare della stagione | No: modifica la forma dei documenti, non il loro numero |
| `$limit` | Restituisce i primi 10 elementi | Sì: dopo `$sort` restituisce gli effettivi "top 10" |

**2. `queries/agg2_op2_player_carreer.js`**: statistiche di un calciatore (`player_id: 56416`) in tutte le competizioni in cui ha giocato.

| Stage | Ruolo | L'ordine degli stage influisce sulle prestazioni? |
| :-- | :-- | :-- |
| `$match` | Seleziona le presenze del giocatore specifico | Sì: prima di `$group` sfrutta l'indice ESR e passa solo i record necessari |
| `$group` | Raggruppa per competizione: presenze totali e da titolare, minuti, gol, assist e ammonizioni | Sì: prima di `$project` fornisce i gol totali per competizione su cui calcolare la media |
| `$project` | Calcola la media gol a partita e formatta i nomi dei campi | No: opera sui soli gruppi prodotti da `$group` (uno per competizione) |
| `$sort` | Ordina le competizioni dalla più alla meno giocata | No: ordina pochi documenti già aggregati |

**3. `queries/agg3_op1_goals_by_half.js`**: gol totali e minuto medio di realizzazione per ciascun tempo di gioco nella stagione 22/23 (`IT1`).

| Stage | Ruolo | L'ordine degli stage influisce sulle prestazioni? |
| :-- | :-- | :-- |
| `$match` | Seleziona solo le partite della stagione indicata | Sì: prima di `$unwind` limita l'operazione a pochi elementi rispetto alla totalità |
| `$unwind` | Genera un documento per ogni evento, eliminando l'array | Sì: srotola solo gli eventi delle partite già filtrate |
| `$match` | Mantiene solo gli eventi di tipo `Goals` | Sì: dopo `$unwind` elimina gli eventi non rilevanti prima che `$group` effettui i calcoli |
| `$group` | Divide i gol tra primo e secondo tempo, calcolando il minuto medio | Sì: calcola solo sui gol già filtrati |
| `$project` | Rinomina `_id` in `fase_gara` e arrotonda `minuto_medio` a un decimale | No: opera su soli 2 documenti |
| `$sort` | Ordina alfabeticamente i tempi di gioco | No: ordina soli 2 documenti |

## 7. Riflessione critica e uso dell'AI

**Parti in cui è stata usata l'AI**: l'AI ci ha permesso di sperimentare operazioni CRUD complesse ed è stata di aiuto nella modellazione e nella progettazione di query e aggregation, durante lo sviluppo dei processi ETL iniziali e di interrogazione del database. Ci ha aiutati a confrontare alcune possibili implementazioni nella scelta tra embedding e referencing e ha supportato l'ottimizzazione e il testing degli schemi di validazione JSON.

**Suggerimento rifiutato e perché**: partendo dalle 4 collezioni raw (`Games`, `Game_Lineups`, `Game_Events`, `Appearances`), l'AI ha suggerito di raggruppare tutto in un'unica collezione `Matches_Final` per semplificare le operazioni CRUD e di querying. Tuttavia, tale procedura ha generato errori in Compass/mongosh, ha richiesto una pipeline ETL in Python pesante e complessa e la singola collezione non rispettava il vincolo di almeno una collezione con 100k documenti. Abbiamo quindi scartato il suggerimento, optando per la suddivisione in `Matches` e `Player_Stats` descritta nel dominio, che ha garantito una maggiore pulizia logica dell'aggregazione.

**Decisione su cui siamo meno convinti**: aver mantenuto nell'array `events` di `Matches` soltanto gli identificativi numerici (`player_id`, `club_id`, `player_assist_id`), senza i nomi di giocatori e club. Sebbene questa scelta mantenga compatti i documenti partita ed eviti ridondanze, rende meno immediata la lettura diretta di una partita completa, richiedendo un passaggio aggiuntivo su `Player_Stats` per risolvere i nominativi.
