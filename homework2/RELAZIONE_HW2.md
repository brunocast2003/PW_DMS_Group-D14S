# Relazione HW2 – D14S (Here we Go + McTominay)

Componenti: Carlo Longobardo; Alessandro Tedesco; [completare componenti McTominay: Bruno Castiglione, … – matricole]

## 1. Workload esteso

Dominio unificato sui JSON aggiornati: `players.json` + `clubs.json` (Here we Go) e `McTomminay.Matches.json` + `McTomminay.Player_Stats.json` (McTominay), collegati da `player_id` / `club_id` / `competition_id`.

| ID | Operazione | Tipo (R/W) | Frequenza stimata | Campi di filtro/ordinamento | Motivazione della stima (1 riga) |
|----|------------|------------|-------------------|-----------------------------|----------------------------------|
| OP1 | Trasferimenti di un giocatore (HW1 Here we Go) | R | Alta | `player_id`; ord. data transfer | Consultata più volte al giorno in analisi carriera. |
| OP2 | Top peak valuation di un club (HW1 Here we Go) | R | Media | `club_id`; `peak_valuation_eur` DESC | Usata più volte a settimana sul valore di rosa. |
| OP7 | Giovani per `sub_position` ordinati per peak (HW1 Here we Go) | R | Alta | `sub_position`, `date_of_birth`; peak DESC | Filtro scout quotidiano sul talento emergente. |
| OP-M1 | Partite di un club in una stagione (HW1 McTominay) | R | Alta | `club_id`, `season`; ord. `date` | Consultazione frequente di risultati/calendario. |
| OP-M2 | Gol di un giocatore sulle partite (HW1 McTominay) | R | Media | `player_id`, evento Goals; ord. data | Profilo prestazionale periodico oltre al mercato. |
| OP8 | Aggregazione fee medie transfer per stagione (HW1 Pipeline B) | R | Media | `season`, `fee_eur>0`; avg DESC | Report di mercato settimanale/mensile. |
| OP9 | Raccomandazione: club raggiunti da compagni di *partita* di X | R | Media | `player_id`; path Match↔Player→Club | Pattern grafo unificato “chi ha giocato con X…”. |
| OP10 | `shortestPath` / path variabile tra due Player via club/transfer | R | Bassa | due `player_id`; `*1..n` | Analisi esplorativa di connessioni, rara. |
| OP11 | ≥3 hop: Player→Match→Club→Competition | R | Media | `player_id` / `competition_id` | Query tipica del modello unito, cadenza settimanale. |

## 2. Modellazione a grafo (max 120 parole per elemento)

Diagramma: `diagrams/graph_model.mmd` (e figura nelle slide).

Elemento del dominio 1 (Player):

Scelta (nodo / relazione / proprietà / label): Nodo `(:Player)` con proprietà anagrafiche/profilo (`full_name`, `date_of_birth`, `sub_position`, `peak_valuation_eur`, …). Relazioni `[:CURRENTLY_AT]->(:Club)`, `[:TRANSFERRED_TO]->(:Club)`, `[:APPEARED_IN]->(:Match)`, `[:SCORED]->(:Match)`.

Alternativa scartata: tenere transfers/appearances come proprietà-array sul Player (come in Mongo). Scartata perché OP9–OP11 richiedono attraversamenti multipli e shortestPath.

Operazioni che motivano la scelta: OP1, OP2, OP7, OP9, OP10, OP11, OP-M2.

Rischio al crescere dei dati (supernodi): giocatori con migliaia di APPEARED_IN / transfer; mitigare con indici su `player_id` e filtri su stagione/data.

-------------------------------------------

Elemento del dominio 2 (Club):

Scelta (nodo / relazione / proprietà / label): Nodo `(:Club)` con stats/stadio in proprietà; `[:IN_COMPETITION]->(:Competition)`; endpoint di HOME/AWAY e transfer.

Alternativa scartata: Stadium come nodo separato obbligatorio. Scartata: poche OP sullo stadio come entità; capacità/nome bastano come proprietà (geo resta in Mongo).

Operazioni che motivano la scelta: OP2, OP-M1, OP9, OP11.

Rischio al crescere dei dati (supernodi): top club con moltissimi TRANSFERRED_TO / Match; path illimitati possono esplodere — usare bound `*..n` e filtri stagione.

-------------------------------------------

Elemento del dominio 3 (Match):

Scelta (nodo / relazione / proprietà / label): Nodo `(:Match {game_id})` con `season`, `date`, score; `[:HOME_TEAM|AWAY_TEAM]->(:Club)`, `[:IN_COMPETITION]->(:Competition)`.

Alternativa scartata: solo relazioni dirette Player–Player “teammate”. Scartata: perde contesto gara/stagione richiesto da OP-M1/OP11.

Operazioni che motivano la scelta: OP-M1, OP9, OP11.

Rischio al crescere dei dati (supernodi): tornei con tante partite; Appearance densi. Import CSV + vincolo UNIQUE su `game_id`.

-------------------------------------------

Elemento del dominio 4 (Competition):

Scelta (nodo / relazione / proprietà / label): Nodo `(:Competition {competition_id})` raggiunto da Club e Match.

Alternativa scartata: solo stringa `competition_id` su Club/Match senza nodo. Scartata: impedisce hop Club→Competition←Match e confronti di lega in OP11.

Operazioni che motivano la scelta: OP11, filtri lega su OP-M1.

Rischio al crescere dei dati (supernodi): poche Competition ma alto grado; ok con indice UNIQUE.

-------------------------------------------

Elemento del dominio 5 (Player_Stats / Appearance):

Scelta (nodo / relazione / proprietà / label): Relazione `(:Player)-[:APPEARED_IN {minutes,goals,…}]->(:Match)` derivata da Player_Stats (non nodo intermedio).

Alternativa scartata: nodo `(:Appearance)`. Scartata: aumenta cardinalità senza beneficio per le OP scelte; la relazione bastava.

Operazioni che motivano la scelta: OP9, OP11, OP-M2 (con SCORED dagli events).

Rischio al crescere dei dati (supernodi): relazione più numerosa del grafo; import a batch e indici su Player/Match.

-------------------------------------------

Corrispondenza tra i modelli:

| Elemento MongoDB | Elemento Neo4j | Cosa cambia |
|------------------|----------------|-------------|
| Documento `players` | Nodo `Player` | Anagrafica/profilo restano proprietà; sparisce il documento monolitico |
| Array `transfers_history[]` | Relazione `TRANSFERRED_TO` verso `Club` | Da embedded array a edge interrogabile nei path |
| Array `market_valuations[]` | CSV `valuations` (opz. non materializzato come edge nel carico base) | Storico quotazioni meno centrale nelle OP grafo; si può aggiungere dopo |
| Documento `clubs` + `squad_stats`/`stadium` | Nodo `Club` (+ proprietà stadio) | Embedded → proprietà; niente GeoJSON nativo come in Mongo |
| `clubs.competition_id` | Nodo `Competition` + `IN_COMPETITION` | Da stringa a nodo condiviso Match/Club |
| Documento `matches` | Nodo `Match` + `HOME_TEAM`/`AWAY_TEAM` | Home/away da sotto-documenti a relazioni |
| Array `matches.events[]` | Relazione `SCORED` (Goals) | Solo eventi utili alle OP; altri tipi non tutti materializzati |
| Documento `player_stats` | Relazione `APPEARED_IN` | Da collezione flat a edge Player–Match |
| `$lookup` players↔clubs↔matches | Attraversamento di relazioni | Join espliciti sostituiti da path Cypher |

## 3. Import (max 100 parole)

Sorgente: JSON aggiornati in Downloads → `neo4j/import/scripts/export_csv_from_json.py` → CSV in `neo4j/import/csv/` → `load_via_driver.py` (Neo4j 5 Docker `d14s-neo4j`).

Trasformazioni: unwind di `transfers_history` e `events`; Player_Stats → `APPEARED_IN`; `$oid`/`$date` appiattiti; stadio/geo come proprietà Club. Dati non caricati come nodi: valuations complete (CSV pronto), eventi non-Goal, coach/url. Per tempi di lab: Match/Appearance possono essere caricati in sottoinsieme (`LIMIT_MATCHES` / `LIMIT_STATS`); players/clubs/transfer completi.

| Nodo/relazione | Numero di nodi/relazioni |
|----------------|--------------------------|
| Player | 50 151 |
| Club | 2 086 (796 da `clubs.json` + club creati da home/away match) |
| Competition | 61 |
| Match | 30 000 (sottoinsieme lab; full disponibile togliendo `LIMIT_MATCHES`) |
| CURRENTLY_AT | 47 164 |
| TRANSFERRED_TO | 182 477 |
| APPEARED_IN | 150 000 (sottoinsieme lab) |
| SCORED | 73 732 |
| HOME_TEAM / AWAY_TEAM | 30 000 / 30 000 |
| IN_COMPETITION | 30 796 |

Dettaglio anche in `neo4j/import/load_counts.txt`.

## 4. Vincoli e indici

Vincoli definiti: UNIQUE su `Player.player_id`, `Club.club_id`, `Competition.competition_id`, `Match.game_id` (`neo4j/schema/constraints.cypher`).

Cosa garantiva `$jsonSchema` e ora non è più garantito, e come lo si compensa: range (`height` 140–230, fee≥0, lat/lon, enum `foot`/`position`, regex date/`competition_id`, `additionalProperties:false`) non sono esprimibili allo stesso modo in Neo4j. Compenso: vincoli UNIQUE + controlli in script di import + eventuali query di auditing; regole di dominio restano documentate da HW1.

| Indice | OP che lo usano | Neo4j Operatore prima → dopo | db hits prima → dopo | ms prima → dopo | File PROFILE |
|--------|-----------------|------------------------------|----------------------|-----------------|--------------|
| `player_subpos_dob` | OP7 | NodeByLabelScan → NodeIndexSeek | access 50152 → 2509 (sum 111627 → 5067) | ≈141 → ≈112 | `neo4j/profile/OP7_before.txt`, `OP7_after.txt` |
| UNIQUE `club_id` + `CURRENTLY_AT` | OP2 | NodeUniqueIndexSeek → stesso (già ottimo via constraint) | access 2 → 2 (sum 308) | ≈100 → ≈96 | `OP2_before.txt`, `OP2_after.txt` |
| UNIQUE `club_id` (+ `match_season` disponibile) | OP-M1 | NodeUniqueIndexSeek su Club (pattern da club) | access 2 → 2 (sum 524) | ≈145 → ≈162 | `OPM1_before.txt`, `OPM1_after.txt` |

Script: `neo4j/profile/run_profile.py` (tag `before`/`after`) + `neo4j/schema/indexes.cypher`.

## 5. Query in Cypher

| OP | File MongoDB | File Cypher | Più semplice da scrivere e perché (1 riga) |
|----|--------------|-------------|--------------------------------------------|
| OP1 | `mongodb/OP1_transfers.js` | `neo4j/queries/OP1_transfers.cypher` | Cypher più leggibile sul path transfer; in Mongo l’array è già embedded. |
| OP2 | `mongodb/OP2_top_peak_by_club.js` | `neo4j/queries/OP2_top_peak_by_club.cypher` | Pari; Mongo aggregation breve, Cypher MATCH+ORDER altrettanto chiaro. |
| OP7 | `mongodb/OP7_young_players.js` | `neo4j/queries/OP7_young_players.cypher` | Pari su filtro proprietà; Mongo find è minimale. |
| OP-M1 | `mongodb/OPM1_club_matches.js` | `neo4j/queries/OPM1_club_matches.cypher` | Pari; OR home/away in Mongo vs pattern con `|` in Cypher. |
| OP-M2 | `mongodb/OPM2_player_events.js` | `neo4j/queries/OPM2_player_events.cypher` | Cypher più semplice (edge SCORED vs `$unwind` events). |
| OP8 | `mongodb/OP8_agg_fees_by_season.js` | `neo4j/queries/OP8_agg_fees_by_season.cypher` | Pari; entrambi usano group/avg su fee. |
| OP9 | `mongodb/OP9_teammate_club_reco.js` | `neo4j/queries/OP9_teammate_club_reco.cypher` | **Cypher** — evita lookup multipli/unwind pesanti. |
| OP10 | `mongodb/OP10_shortestPath_note.js` | `neo4j/queries/OP10_shortestPath_players.cypher` | **Cypher** — `shortestPath` nativo assente in Mongo. |
| OP11 | `mongodb/OP11_three_hop.js` | `neo4j/queries/OP11_three_hop.cypher` | **Cypher** — 3 hop dichiarativi vs pipeline di `$lookup`. |

## 6. Analisi comparativa (max 600 parole)

### Somiglianze
Entrambi i sistemi modellano lo stesso dominio calcio (giocatori, club, competizioni, partite). Le proprietà “di scheda” (nome, ruolo, peak value, season) restano attributi. Le operazioni di filtro semplice (OP2, OP7) sono concettualmente uguali: predicare su campi e ordinare.

### Differenze
MongoDB (HW1) ottimizza documenti self-contained: carriera e quotazioni dentro `players`, eventi dentro `matches`. Neo4j espone le connessioni come cittadini di prima classe. Il punto di unione D14S (`player_id`/`club_id`) in Mongo richiede `$lookup` ripetuti; nel grafo diventa un path.

### Esempi
OP1 in Mongo è una proiezione di array; in Neo4j è `(Player)-[:TRANSFERRED_TO]->(Club)`. OP9 (“compagni di partita che poi trasferiscono”) in Mongo è una pipeline lunga su `player_stats`+`players`; in Cypher è un pattern di poche righe. OP10 non ha equivalente nativo in Mongo.

### Vantaggi e limiti
MongoDB conviene su schede complete, validazione `$jsonSchema`, geo (`$near`) e aggiornamenti embedded (OP4 upsert HW1). Neo4j conviene su raccomandazioni, shortest path e hop ≥3 sul dataset unito. Limite Neo4j: vincoli di dominio numerici/enum più deboli; limite Mongo: esplosione di join per analisi trasversali mercato+partite.

### Prestazioni delle query
Le OP a proprietà singola restano competitive in entrambi (con indici). Le OP a grafo (OP9–OP11) riducono complessità di scrittura e spesso i dati toccati se il pattern è selettivo; in assenza di indici Neo4j può fare `NodeByLabelScan` costosi (da cui PROFILE prima/dopo). L’import grafo ha costo iniziale più alto del load Mongo.

### Un'idea diffusa smentita o ridimensionata dai nostri dati
L’idea che “il grafo renda tutto automaticamente più veloce” va ridimensionata: senza indici, OP7 su etichetta `Player` resta uno scan; il vantaggio netto emerge sulle query di connessione cross-collezione (OP9–OP11), non sul semplice sort di peak value già denormalizzato in Mongo.

## 7. Riflessione critica e uso dell'AI (max 250 parole)

Parti in cui è stata usata l'AI: bozza struttura cartelle HW2, script di export/load CSV, bozza query Cypher OP9–OP11, sintesi sezioni 6–7, generazione slide.

Un suggerimento rifiutato e perché: proposta di modellare ogni riga di `market_valuations` come nodo/`VALUED_AT` subito nel carico base — rifiutata perché aumenta moltissimo cardinalità e non è richiesta dalle OP grafo prioritarie (si lascia il CSV pronto per estensioni). Altro rifiuto: shortestPath non limitato su tutte le tipologie di relazione senza bound — rischio esplosione su supernodi club.

Cosa cambieremmo nel modello MongoDB dell'homework 1: prevedere da subito una collezione (o vista) delle apparizioni/partite allineata agli stessi id usati in players/clubs, e ridurre dipendenza da array molto grandi quando servono analisi cross-entity; tenere comunque embedding per la scheda giocatore “one-read”. Unificare naming `club_id` tra sottogruppi già in HW1 avrebbe semplificato HW2.
