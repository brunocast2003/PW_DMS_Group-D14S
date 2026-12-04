// OP2 – Top peak valuation dei giocatori di un club (da HW1 Here we Go / Pipeline A)
// Esempio: club_id = 6195 (SSC Napoli)
MATCH (p:Player)-[:CURRENTLY_AT]->(c:Club {club_id: 6195})
RETURN p.player_id AS id, p.full_name AS name, p.position AS position,
       p.peak_valuation_eur AS peak, c.name AS club
ORDER BY p.peak_valuation_eur DESC
LIMIT 5;
