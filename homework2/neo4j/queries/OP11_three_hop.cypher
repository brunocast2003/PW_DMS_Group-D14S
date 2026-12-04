// OP11 – Attraversamento ≥3 livelli:
// Player -APPEARED_IN-> Match -HOME_TEAM|AWAY_TEAM-> Club -IN_COMPETITION-> Competition
MATCH (p:Player {player_id: 88755})-[:APPEARED_IN]->(m:Match)
      -[:HOME_TEAM|AWAY_TEAM]->(c:Club)
      -[:IN_COMPETITION]->(comp:Competition)
RETURN DISTINCT p.full_name AS player,
       m.game_id AS game_id,
       c.name AS club,
       comp.competition_id AS competition
LIMIT 50;

// Variante “compagni di competizione” (ancora 3+ hop, anche all’indietro):
// MATCH (p:Player {player_id: 88755})-[:CURRENTLY_AT]->(c:Club)-[:IN_COMPETITION]->(comp:Competition)
//       <-[:IN_COMPETITION]-(other:Club)<-[:CURRENTLY_AT]-(mate:Player)
// WHERE mate.player_id <> p.player_id
// RETURN comp.competition_id, other.name, mate.full_name
// LIMIT 50;
