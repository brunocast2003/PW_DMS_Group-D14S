// =============================================================================
// Indici secondari (RANGE) — HW2 §4
// =============================================================================
// Oltre ai vincoli UNIQUE in constraints.cql (indici sugli id), questi RANGE
// ottimizzano i filtri delle OP che non cercano per id.
//
// Procedura PROFILE:
//   1. PROFILE senza questi indici  → profile/OPx_before.txt
//   2. eseguire questo file → SHOW INDEXES (ONLINE)
//   3. PROFILE di nuovo             → profile/OPx_after.txt
// =============================================================================

// OP2 — Match filtrato per competition_id + season
CREATE INDEX match_comp_season IF NOT EXISTS
FOR (m:Match) ON (m.competition_id, m.season);

// OP7 — lookup Player per full_name (shortestPath)
CREATE INDEX player_full_name IF NOT EXISTS
FOR (p:Player) ON (p.full_name);

// Supporto lookup Club per nome
CREATE INDEX club_name IF NOT EXISTS
FOR (c:Club) ON (c.name);

// OP5 — filtro su PLAYED_IN.club_id
CREATE RANGE INDEX played_in_club_id IF NOT EXISTS
FOR ()-[r:PLAYED_IN]-() ON (r.club_id);
