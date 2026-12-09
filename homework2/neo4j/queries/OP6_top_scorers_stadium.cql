// OP6 in Cypher, ricerca i giocatori del napoli (club_id 6195) che hanno segnato di più nello stadio casalingo

// Soluzione MIGLIORE rispetto a javascript

MATCH (c:Club {club_id: 6195})-[:HAS_STADIUM]->(s:Stadium)<-[:PLAYED_AT]-(m:Match)<-[r:PLAYED_IN]-(p:Player)
WHERE r.club_id = c.club_id AND r.goals > 0
WITH p, s, sum(r.goals) AS gol_totali
ORDER BY gol_totali DESC
LIMIT 10
RETURN p.full_name AS marcatore, s.name AS stadio, gol_totali;