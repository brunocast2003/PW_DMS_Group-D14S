from neo4j import GraphDatabase

tests = [
    (
        "OP2",
        "MATCH (p:Player)-[:CURRENTLY_AT]->(c:Club {club_id: 6195}) "
        "RETURN p.full_name, p.peak_valuation_eur ORDER BY p.peak_valuation_eur DESC LIMIT 5",
    ),
    (
        "OP7",
        "MATCH (p:Player) WHERE p.sub_position='Centre-Back' AND p.date_of_birth>='2002-01-01' "
        "RETURN count(*) AS n",
    ),
    (
        "OP8",
        "MATCH (:Player)-[t:TRANSFERRED_TO]->(:Club) WHERE t.fee_eur>0 "
        "RETURN t.season AS season, avg(t.fee_eur) AS avg_fee ORDER BY avg_fee DESC LIMIT 3",
    ),
    (
        "OP10",
        "MATCH (a:Player {player_id:88755}),(b:Player {player_id:96341}) "
        "MATCH path=shortestPath((a)-[:CURRENTLY_AT|TRANSFERRED_TO*..8]-(b)) "
        "RETURN length(path) AS hops",
    ),
    (
        "OP11",
        "MATCH (p:Player {player_id:88755})-[:APPEARED_IN]->(m:Match)"
        "-[:HOME_TEAM|AWAY_TEAM]->(c:Club)-[:IN_COMPETITION]->(comp:Competition) "
        "RETURN count(*) AS n",
    ),
    (
        "OP9",
        "MATCH (x:Player {player_id:88755})-[:APPEARED_IN]->(m:Match)<-[:APPEARED_IN]-(mate:Player) "
        "WHERE mate.player_id<>x.player_id "
        "MATCH (mate)-[:TRANSFERRED_TO]->(c:Club) "
        "RETURN c.name AS club, count(DISTINCT mate) AS n ORDER BY n DESC LIMIT 5",
    ),
]

d = GraphDatabase.driver("bolt://localhost:7687", auth=("neo4j", "password123"))
with d.session() as s:
    for name, q in tests:
        try:
            rows = list(s.run(q))
            print(name, "OK", rows[:3])
        except Exception as e:
            print(name, "FAIL", e)
d.close()
