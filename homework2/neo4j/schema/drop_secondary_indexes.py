from neo4j import GraphDatabase
import os

URI = os.environ.get("NEO4J_URI", "bolt://localhost:7687")
USER = os.environ.get("NEO4J_USER", "neo4j")
PASSWORD = os.environ.get("NEO4J_PASSWORD", "password123")

NAMES = [
    "player_subpos_dob",
    "player_peak",
    "player_club",
    "match_season",
    "match_date",
    "match_competition",
]

def main():
    d = GraphDatabase.driver(URI, auth=(USER, PASSWORD))
    with d.session() as s:
        for name in NAMES:
            s.run(f"DROP INDEX {name} IF EXISTS")
            print("dropped", name)
    d.close()

if __name__ == "__main__":
    main()
