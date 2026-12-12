// OP5 in Cypher, giocatori del milan che hanno giocato più partite insieme

MATCH (p1:Player)-[r1:PLAYED_IN]->(m:Match)<-[r2:PLAYED_IN]-(p2:Player)
WHERE r1.club_id = 5
  AND r2.club_id = 5
  AND p1.player_id < p2.player_id
WITH p1, p2, count(DISTINCT m) AS partite_insieme
ORDER BY partite_insieme DESC
LIMIT 10
RETURN p1.full_name AS giocatore_1,
       p2.full_name AS giocatore_2,
       partite_insieme;