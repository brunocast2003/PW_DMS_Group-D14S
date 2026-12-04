from neo4j import GraphDatabase
import os

URI = os.environ.get("NEO4J_URI", "bolt://localhost:7687")
USER = os.environ.get("NEO4J_USER", "neo4j")
PASSWORD = os.environ.get("NEO4J_PASSWORD", "password123")

IDX = [
    "CREATE INDEX player_subpos_dob IF NOT EXISTS FOR (p:Player) ON (p.sub_position, p.date_of_birth)",
    "CREATE INDEX player_peak IF NOT EXISTS FOR (p:Player) ON (p.peak_valuation_eur)",
    "CREATE INDEX player_club IF NOT EXISTS FOR (p:Player) ON (p.club_id)",
    "CREATE INDEX match_season IF NOT EXISTS FOR (m:Match) ON (m.season)",
    "CREATE INDEX match_date IF NOT EXISTS FOR (m:Match) ON (m.date)",
    "CREATE INDEX match_competition IF NOT EXISTS FOR (m:Match) ON (m.competition_id)",
]

def main():
    d = GraphDatabase.driver(URI, auth=(USER, PASSWORD))
    with d.session() as s:
        for q in IDX:
            s.run(q)
            print("OK", q)
    d.close()

if __name__ == "__main__":
    main()
