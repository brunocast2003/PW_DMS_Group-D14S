// OP1 in cypher, rettifica VAR di un evento di una partita

MATCH (p:Player)-[e:EVENT_IN {game_event_id: "198790dc435e3bed0d36ca8c3ec7485d"}]->(m:Match {game_id: 3844761})
SET e.type = "Disallowed Goal (VAR)",
    e.var_reviewed = true,
    e.updated_at = datetime()
RETURN m.game_id AS partita,
       p.full_name AS calciatore,
       e.game_event_id AS evento,
       e.type AS esito;