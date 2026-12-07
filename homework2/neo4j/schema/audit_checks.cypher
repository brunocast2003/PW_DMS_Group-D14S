// Query di controllo (compenso rispetto a $jsonSchema HW1)
// Eseguire una alla volta su DB dms e annotare il count.

// P1 – full_name obbligatorio / lunghezza minima
MATCH (p:Player)
WHERE p.full_name IS NULL OR size(toString(p.full_name)) < 2
RETURN count(p) AS violations_full_name;

// P2 – position enum
MATCH (p:Player)
WHERE p.position IS NOT NULL
  AND NOT p.position IN ['Goalkeeper','Defender','Midfield','Attack','Missing']
RETURN count(p) AS violations_position_enum;

// P3 – height range 140..230
MATCH (p:Player)
WHERE p.height_in_cm IS NOT NULL
  AND (p.height_in_cm < 140 OR p.height_in_cm > 230)
RETURN count(p) AS violations_height_range;

// P4 – foot enum
MATCH (p:Player)
WHERE p.foot IS NOT NULL
  AND NOT p.foot IN ['left','right','both']
RETURN count(p) AS violations_foot_enum;

// C1 – club name obbligatorio
MATCH (c:Club)
WHERE c.name IS NULL OR size(toString(c.name)) < 2
RETURN count(c) AS violations_club_name;

// R2 – coerenza Player.club_id con relazione CURRENTLY_AT
MATCH (p:Player)
WHERE p.club_id IS NOT NULL
  AND NOT (p)-[:CURRENTLY_AT]->(:Club {club_id: p.club_id})
RETURN count(p) AS violations_player_club_link;

// M1 – gol partita >= 0
MATCH (m:Match)
WHERE (m.home_goals IS NOT NULL AND m.home_goals < 0)
   OR (m.away_goals IS NOT NULL AND m.away_goals < 0)
RETURN count(m) AS violations_match_goals;
