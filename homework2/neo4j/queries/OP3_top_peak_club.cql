// OP3 in Cypher, ricerca i giocatori del napoli (club_id 6195) che hanno avuto la valutazione più alta in carriera
// limit a 5 giocatori, ordinati per valutazione.

MATCH (p:Player)-[:PLAYS_FOR]->(c:Club {club_id: 6195})
WITH c, p
ORDER BY p.peak_valuation_eur DESC
LIMIT 5
RETURN c.name AS club,
       collect({player: p.full_name, peak_eur: p.peak_valuation_eur}) AS top_players;