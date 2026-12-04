// OP9 – Raccomandazione unificata:
// chi ha giocato IN PARTITA con X ha anche un TRANSFER verso certi club
// Pattern: Player - APPEARED_IN -> Match <- APPEARED_IN - Player - TRANSFERRED_TO -> Club
// Esempio player_id = 88755
MATCH (x:Player {player_id: 88755})-[:APPEARED_IN]->(m:Match)<-[:APPEARED_IN]-(mate:Player)
WHERE mate.player_id <> x.player_id
MATCH (mate)-[:TRANSFERRED_TO]->(c:Club)
WITH c, count(DISTINCT mate) AS mates_who_joined
RETURN c.club_id AS club_id, c.name AS club, mates_who_joined
ORDER BY mates_who_joined DESC
LIMIT 15;
