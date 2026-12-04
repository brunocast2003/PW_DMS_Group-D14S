// Indici per le OP del workload (eseguire DOPO i vincoli; misurare PROFILE prima/dopo)
// OP7 / scouting giovani
CREATE INDEX player_subpos_dob IF NOT EXISTS
FOR (p:Player) ON (p.sub_position, p.date_of_birth);

CREATE INDEX player_peak IF NOT EXISTS
FOR (p:Player) ON (p.peak_valuation_eur);

// OP2 top valuation per club
CREATE INDEX player_club IF NOT EXISTS
FOR (p:Player) ON (p.club_id);

// OP-M1 partite per club/stagione (via relazioni + proprietà Match)
CREATE INDEX match_season IF NOT EXISTS
FOR (m:Match) ON (m.season);

CREATE INDEX match_date IF NOT EXISTS
FOR (m:Match) ON (m.date);

CREATE INDEX match_competition IF NOT EXISTS
FOR (m:Match) ON (m.competition_id);

// Appearance / stats
CREATE INDEX appearance_lookup_hint IF NOT EXISTS
FOR (p:Player) ON (p.position);
