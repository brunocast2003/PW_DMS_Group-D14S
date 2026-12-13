// =============================================================================
// File: audit_checks_sez4_jsonSchema.cypher
// Query di audit (controllo) — HW2 §4 (compenso vs $jsonSchema HW1)
// =============================================================================
//   La traccia §4 chiede di confrontare i vincoli Neo4j con i $jsonSchema di HW1
//   e di indicare cosa non si garantisce più + come compensarlo.
//   Neo4j (Community) con UNIQUE assicura soprattutto l'identità dei nodi
//   (player_id, club_id, game_id, …), NON enum / range / required annidati.
//   Queste query CONTANO le violazioni: non creano vincoli, sono il "compenso"
//   (query di controllo) rispetto a playersValidator / clubsValidator di HW1.
//
// Come usarle:
//   1. Apri Query sul database Neo4j del progetto
//   2. Copia un solo blocco MATCH … RETURN count(…)
//   3. Annota il numero (idealmente 0; P1 può essere > 0, vedi sotto)
//   4. Ripeti per ogni check
//
// Risultati misurati:
//   P1=39194  P2=0  P3=0  P4=0  C1=0  R2=0  M1=0
// =============================================================================

// -----------------------------------------------------------------------------
// P1 – full_name obbligatorio / minLength (come $jsonSchema su Players)
// Atteso tipico: > 0 se esistono Player "stub" creati solo da EVENT_IN / stats
// (MERGE su player_id senza full_name da players.json).
// -----------------------------------------------------------------------------
MATCH (p:Player)
WHERE p.full_name IS NULL OR size(toString(p.full_name)) < 2
RETURN count(p) AS violations_full_name;

// -----------------------------------------------------------------------------
// P2 – position enum (Goalkeeper | Defender | Midfield | Attack | Missing)
// Conta solo i Player che HANNO position ma fuori enum.
// -----------------------------------------------------------------------------
MATCH (p:Player)
WHERE p.position IS NOT NULL
  AND NOT p.position IN ['Goalkeeper','Defender','Midfield','Attack','Missing']
RETURN count(p) AS violations_position_enum;

// -----------------------------------------------------------------------------
// P3 – height_in_cm range 140..230 (come validator HW1)
// -----------------------------------------------------------------------------
MATCH (p:Player)
WHERE p.height_in_cm IS NOT NULL
  AND (p.height_in_cm < 140 OR p.height_in_cm > 230)
RETURN count(p) AS violations_height_range;

// -----------------------------------------------------------------------------
// P4 – foot enum (left | right | both)
// -----------------------------------------------------------------------------
MATCH (p:Player)
WHERE p.foot IS NOT NULL
  AND NOT p.foot IN ['left','right','both']
RETURN count(p) AS violations_foot_enum;

// -----------------------------------------------------------------------------
// C1 – Club.name obbligatorio / lunghezza minima
// -----------------------------------------------------------------------------
MATCH (c:Club)
WHERE c.name IS NULL OR size(toString(c.name)) < 2
RETURN count(c) AS violations_club_name;

// -----------------------------------------------------------------------------
// R2 – coerenza modello: al più un club corrente via PLAYS_FOR
// (in HW1 club corrente era in profile.club_id; qui è la relazione PLAYS_FOR)
// -----------------------------------------------------------------------------
MATCH (p:Player)-[:PLAYS_FOR]->(:Club)
WITH p, count(*) AS n
WHERE n > 1
RETURN count(p) AS violations_multiple_plays_for;

// -----------------------------------------------------------------------------
// M1 – gol partita >= 0 (home_goals / away_goals non negativi)
// -----------------------------------------------------------------------------
MATCH (m:Match)
WHERE (m.home_goals IS NOT NULL AND m.home_goals < 0)
   OR (m.away_goals IS NOT NULL AND m.away_goals < 0)
RETURN count(m) AS violations_match_goals;
