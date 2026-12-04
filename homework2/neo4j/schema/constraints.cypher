// Vincoli di unicità / esistenza — eseguire PRIMA dell'import pesante delle relazioni
CREATE CONSTRAINT player_id IF NOT EXISTS
FOR (p:Player) REQUIRE p.player_id IS UNIQUE;

CREATE CONSTRAINT club_id IF NOT EXISTS
FOR (c:Club) REQUIRE c.club_id IS UNIQUE;

CREATE CONSTRAINT competition_id IF NOT EXISTS
FOR (x:Competition) REQUIRE x.competition_id IS UNIQUE;

CREATE CONSTRAINT match_id IF NOT EXISTS
FOR (m:Match) REQUIRE m.game_id IS UNIQUE;
