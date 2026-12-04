// OP-M2 – Gol di un giocatore nelle partite (eventi / SCORED) (da HW1 McTominay)
MATCH (p:Player {player_id: 88755})-[g:SCORED]->(m:Match)
RETURN p.full_name AS player, m.game_id AS game_id, m.date AS date,
       g.minute AS minute, m.competition_id AS competition
ORDER BY m.date, g.minute;
