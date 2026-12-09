// OP1 in cypher, Registrazione o rettifica VAR di un evento di una partita in corso o recente

// Rettifica proprietà di un nodo GameEvent collegato al Match
MATCH (m:Match {game_id: 3844761})-[:HAS_EVENT]->(e:GameEvent {game_event_id: "8637870438db5c80b2ce9ee1da3ed11a"})
SET e.type = "Disallowed Goal (VAR)",
    e.var_reviewed = true,
    e.updated_at = datetime()
RETURN m.game_id AS partita, e.game_event_id AS evento, e.type AS esito;

