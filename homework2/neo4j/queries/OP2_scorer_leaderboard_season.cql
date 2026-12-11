// OP2 in cypher, Classifica marcatori di una stagione 

MATCH (p:Player)-[r:PLAYED_IN]->(m:Match)-[:PART_OF]->(comp:Competition {competition_id: "IT1"})
WHERE m.season = 2023 AND r.goals > 0
WITH p, sum(r.goals) AS gol_totali, count(m) AS presenze
ORDER BY gol_totali DESC, presenze ASC
LIMIT 10
RETURN p.player_id AS player_id,
       p.full_name AS marcatore,
       gol_totali,
       presenze;