// Vincoli UNIQUE – eseguiti su DB dms
CREATE CONSTRAINT player_id_unique IF NOT EXISTS
FOR (p:Player) REQUIRE p.player_id IS UNIQUE;

CREATE CONSTRAINT club_id_unique IF NOT EXISTS
FOR (c:Club) REQUIRE c.club_id IS UNIQUE;

CREATE CONSTRAINT match_game_id_unique IF NOT EXISTS
FOR (m:Match) REQUIRE m.game_id IS UNIQUE;

SHOW CONSTRAINTS;
