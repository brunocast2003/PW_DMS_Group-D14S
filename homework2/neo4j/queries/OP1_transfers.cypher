// OP1 – Trasferimenti di un giocatore (da HW1 Here we Go)
// Parametro esempio: player_id = 88755 (De Bruyne) — sostituire se assente
MATCH (p:Player {player_id: 88755})-[t:TRANSFERRED_TO]->(c:Club)
RETURN p.full_name AS player, t.date AS date, t.season AS season,
       t.from_club_id AS from_club_id, c.club_id AS to_club_id, c.name AS to_club,
       t.fee_eur AS fee_eur
ORDER BY t.date;
