// OP10a – Cammino minimo tra due giocatori via club (CURRENTLY_AT / TRANSFERRED_TO)
// Sostituire gli id con due giocatori presenti nel grafo
MATCH (a:Player {player_id: 88755}), (b:Player {player_id: 96341})
MATCH path = shortestPath(
  (a)-[:CURRENTLY_AT|TRANSFERRED_TO*..8]-(b)
)
RETURN length(path) AS hops, [n IN nodes(path) | coalesce(n.full_name, n.name, toString(n.club_id))] AS nodes;

// OP10b – Path a lunghezza variabile tra due club tramite giocatori che ci hanno giocato
// MATCH (c1:Club {club_id: 6195}), (c2:Club {club_id: 985})
// MATCH path = (c1)<-[:CURRENTLY_AT|TRANSFERRED_TO*1..4]-(p:Player)-[:CURRENTLY_AT|TRANSFERRED_TO*1..4]->(c2)
// RETURN path LIMIT 5;
