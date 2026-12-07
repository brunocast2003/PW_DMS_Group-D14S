// Indici RANGE – non eliminare dopo i PROFILE (restano nello schema)
CREATE INDEX player_club_id IF NOT EXISTS
FOR (p:Player) ON (p.club_id);

CREATE INDEX player_full_name IF NOT EXISTS
FOR (p:Player) ON (p.full_name);

CREATE INDEX club_competition_id IF NOT EXISTS
FOR (c:Club) ON (c.competition_id);

CREATE INDEX match_comp_season IF NOT EXISTS
FOR (m:Match) ON (m.competition_id, m.season);

CREATE INDEX club_name IF NOT EXISTS
FOR (c:Club) ON (c.name);

SHOW INDEXES;
