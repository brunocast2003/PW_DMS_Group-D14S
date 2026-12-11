// OP7 in cypher, ricerca la shortest path tra 2 giocatori, 
// attraversando i club in cui hanno giocato ed altri giocatori che hanno giocato nei loro stessi club

// opzione migliore rispetto a javascript
MATCH (p1:Player {full_name: "Scott McTominay"}),
      (p2:Player {full_name: "Kevin De Bruyne"})
MATCH path = shortestPath((p1)-[:TRANSFERRED_TO|PLAYS_FOR*..8]-(p2))
WHERE NONE(n IN nodes(path) WHERE n:Club AND n.club_id IN [123, 515])
RETURN [n IN nodes(path) | coalesce(n.full_name, n.name)] AS catena,
       length(path) AS salti;