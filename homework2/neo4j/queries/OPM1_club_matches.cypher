// OP-M1 – Partite di un club in una stagione (da HW1 McTominay)
// Esempio: club_id = 6195, season = 2023
MATCH (m:Match)-[:HOME_TEAM|AWAY_TEAM]->(c:Club {club_id: 6195})
WHERE m.season = 2023
RETURN m.game_id AS game_id, m.date AS date, m.round AS round,
       m.home_goals AS home_goals, m.away_goals AS away_goals,
       c.name AS club
ORDER BY m.date;
