CREATE CONSTRAINT club_id_unique IF NOT EXISTS FOR (c:Club) REQUIRE c.club_id IS UNIQUE;
CREATE CONSTRAINT player_id_unique IF NOT EXISTS FOR (p:Player) REQUIRE p.player_id IS UNIQUE;
CREATE CONSTRAINT match_id_unique IF NOT EXISTS FOR (m:Match) REQUIRE m.game_id IS UNIQUE;
CREATE CONSTRAINT stadium_name_unique IF NOT EXISTS FOR (s:Stadium) REQUIRE s.name IS UNIQUE;