// OP2 in Cypher - Classifica marcatori di una stagione
MATCH (p:Player)-[r:PLAYED_IN]->(m:Match {competition_id: "IT1", season: 2023})
WHERE r.goals > 0
WITH p, sum(r.goals) AS gol_totali, count(m) AS presenze
ORDER BY gol_totali DESC, presenze ASC
LIMIT 10
RETURN p.player_id AS player_id,
       p.full_name AS marcatore,
       gol_totali,
       presenze;