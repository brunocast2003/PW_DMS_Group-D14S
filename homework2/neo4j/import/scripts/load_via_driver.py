"""
Load CSV into Neo4j via official driver (batched UNWIND).
Env:
  NEO4J_URI=bolt://localhost:7687
  NEO4J_USER=neo4j
  NEO4J_PASSWORD=password123
  CSV_DIR=.../homework2/neo4j/import/csv
"""
from __future__ import annotations

import csv
import os
import time
from pathlib import Path

from neo4j import GraphDatabase

URI = os.environ.get("NEO4J_URI", "bolt://localhost:7687")
USER = os.environ.get("NEO4J_USER", "neo4j")
PASSWORD = os.environ.get("NEO4J_PASSWORD", "password123")
CSV_DIR = Path(
    os.environ.get(
        "CSV_DIR",
        Path(__file__).resolve().parents[1] / "csv",
    )
)
BATCH = int(os.environ.get("BATCH", "2000"))


def read_csv(name):
    path = CSV_DIR / name
    with path.open(encoding="utf-8", newline="") as f:
        for row in csv.DictReader(f):
            yield row


def batched(iterable, n):
    buf = []
    for x in iterable:
        buf.append(x)
        if len(buf) >= n:
            yield buf
            buf = []
    if buf:
        yield buf


def run():
    driver = GraphDatabase.driver(URI, auth=(USER, PASSWORD))
    driver.verify_connectivity()
    print("Connected", URI)

    def write(query, rows, label):
        t0 = time.time()
        total = 0
        with driver.session() as session:
            for chunk in batched(rows, BATCH):
                session.run(query, rows=chunk)
                total += len(chunk)
                if total % (BATCH * 10) == 0:
                    print(f"  {label}: {total}")
        print(f"{label}: {total} in {time.time()-t0:.1f}s")

    # Constraints
    with driver.session() as s:
        for stmt in [
            "CREATE CONSTRAINT player_id IF NOT EXISTS FOR (p:Player) REQUIRE p.player_id IS UNIQUE",
            "CREATE CONSTRAINT club_id IF NOT EXISTS FOR (c:Club) REQUIRE c.club_id IS UNIQUE",
            "CREATE CONSTRAINT competition_id IF NOT EXISTS FOR (x:Competition) REQUIRE x.competition_id IS UNIQUE",
            "CREATE CONSTRAINT match_id IF NOT EXISTS FOR (m:Match) REQUIRE m.game_id IS UNIQUE",
        ]:
            s.run(stmt)
    print("Constraints OK")

    write(
        """
        UNWIND $rows AS row
        MERGE (c:Competition {competition_id: row.competition_id})
        """,
        read_csv("competitions.csv"),
        "Competition",
    )

    write(
        """
        UNWIND $rows AS row
        MERGE (cl:Club {club_id: toInteger(row.club_id)})
        SET cl.name = row.name,
            cl.competition_id = row.competition_id,
            cl.market_value_eur = toInteger(row.market_value_eur),
            cl.squad_size = toInteger(row.squad_size),
            cl.stadium_name = row.stadium_name,
            cl.stadium_capacity = toInteger(row.stadium_capacity)
        WITH cl, row
        WHERE row.competition_id <> ''
        MATCH (comp:Competition {competition_id: row.competition_id})
        MERGE (cl)-[:IN_COMPETITION]->(comp)
        """,
        read_csv("clubs.csv"),
        "Club",
    )

    write(
        """
        UNWIND $rows AS row
        MERGE (p:Player {player_id: toInteger(row.player_id)})
        SET p.full_name = row.full_name,
            p.date_of_birth = row.date_of_birth,
            p.country_of_birth = row.country_of_birth,
            p.citizenship = row.citizenship,
            p.height_in_cm = CASE WHEN row.height_in_cm='' THEN null ELSE toInteger(row.height_in_cm) END,
            p.foot = row.foot,
            p.position = row.position,
            p.sub_position = row.sub_position,
            p.club_id = CASE WHEN row.club_id='' THEN null ELSE toInteger(row.club_id) END,
            p.contract_expires = CASE WHEN row.contract_expires='' THEN null ELSE row.contract_expires END,
            p.peak_valuation_eur = toInteger(row.peak_valuation_eur)
        WITH p, row
        WHERE row.club_id <> ''
        MATCH (cl:Club {club_id: toInteger(row.club_id)})
        MERGE (p)-[:CURRENTLY_AT]->(cl)
        """,
        read_csv("players.csv"),
        "Player",
    )

    write(
        """
        UNWIND $rows AS row
        MATCH (p:Player {player_id: toInteger(row.player_id)})
        WHERE row.to_club_id <> ''
        MATCH (to:Club {club_id: toInteger(row.to_club_id)})
        MERGE (p)-[t:TRANSFERRED_TO {date: row.date, to_club_id: toInteger(row.to_club_id)}]->(to)
        SET t.season = row.season,
            t.fee_eur = CASE WHEN row.fee_eur='' THEN null ELSE toInteger(row.fee_eur) END,
            t.from_club_id = CASE WHEN row.from_club_id='' THEN null ELSE toInteger(row.from_club_id) END
        """,
        read_csv("transfers.csv"),
        "TRANSFERRED_TO",
    )

    write(
        """
        UNWIND $rows AS row
        MERGE (m:Match {game_id: toInteger(row.game_id)})
        SET m.competition_id = row.competition_id,
            m.season = CASE WHEN row.season='' THEN null ELSE toInteger(row.season) END,
            m.date = row.date,
            m.round = row.round,
            m.stadium = row.stadium,
            m.home_goals = CASE WHEN row.home_goals='' THEN null ELSE toInteger(row.home_goals) END,
            m.away_goals = CASE WHEN row.away_goals='' THEN null ELSE toInteger(row.away_goals) END
        WITH m, row
        OPTIONAL MATCH (comp:Competition {competition_id: row.competition_id})
        FOREACH (_ IN CASE WHEN comp IS NULL THEN [] ELSE [1] END | MERGE (m)-[:IN_COMPETITION]->(comp))
        WITH m, row
        FOREACH (_ IN CASE WHEN row.home_club_id='' THEN [] ELSE [1] END |
          MERGE (h:Club {club_id: toInteger(row.home_club_id)})
          MERGE (m)-[:HOME_TEAM]->(h)
        )
        FOREACH (_ IN CASE WHEN row.away_club_id='' THEN [] ELSE [1] END |
          MERGE (a:Club {club_id: toInteger(row.away_club_id)})
          MERGE (m)-[:AWAY_TEAM]->(a)
        )
        """,
        read_csv("matches.csv"),
        "Match",
    )

    write(
        """
        UNWIND $rows AS row
        MATCH (p:Player {player_id: toInteger(row.player_id)})
        MATCH (m:Match {game_id: toInteger(row.game_id)})
        MERGE (p)-[r:APPEARED_IN]->(m)
        SET r.minutes_played = CASE WHEN row.minutes_played='' THEN null ELSE toInteger(row.minutes_played) END,
            r.goals = toInteger(row.goals),
            r.assists = toInteger(row.assists),
            r.club_id = CASE WHEN row.club_id='' THEN null ELSE toInteger(row.club_id) END,
            r.position = row.position,
            r.lineup_type = row.lineup_type
        """,
        read_csv("appearances.csv"),
        "APPEARED_IN",
    )

    # Only Goals from events
    def goal_rows():
        for row in read_csv("events.csv"):
            if row.get("type") == "Goals" and row.get("player_id"):
                yield row

    write(
        """
        UNWIND $rows AS row
        MATCH (p:Player {player_id: toInteger(row.player_id)})
        MATCH (m:Match {game_id: toInteger(row.game_id)})
        MERGE (p)-[g:SCORED {game_event_id: row.game_event_id}]->(m)
        SET g.minute = CASE WHEN row.minute='' THEN null ELSE toInteger(row.minute) END,
            g.club_id = CASE WHEN row.club_id='' THEN null ELSE toInteger(row.club_id) END
        """,
        goal_rows(),
        "SCORED",
    )

    with driver.session() as s:
        counts = list(
            s.run(
                """
                MATCH (n)
                WITH labels(n)[0] AS label, count(*) AS c
                RETURN label, c ORDER BY label
                """
            )
        )
        print("NODE COUNTS:")
        for r in counts:
            print(" ", r["label"], r["c"])
        rels = list(
            s.run(
                """
                MATCH ()-[r]->()
                WITH type(r) AS t, count(*) AS c
                RETURN t, c ORDER BY t
                """
            )
        )
        print("REL COUNTS:")
        for r in rels:
            print(" ", r["t"], r["c"])

    driver.close()
    print("DONE")


if __name__ == "__main__":
    run()
