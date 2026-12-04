"""Run PROFILE on key queries; write Neo4j string-representation reports."""
from __future__ import annotations

import os
from pathlib import Path

from neo4j import GraphDatabase

URI = os.environ.get("NEO4J_URI", "bolt://localhost:7687")
USER = os.environ.get("NEO4J_USER", "neo4j")
PASSWORD = os.environ.get("NEO4J_PASSWORD", "password123")
OUT = Path(__file__).resolve().parent

QUERIES = {
    "OP7": """
        PROFILE
        MATCH (p:Player)
        WHERE p.sub_position = 'Centre-Back' AND p.date_of_birth >= '2002-01-01'
        RETURN p.full_name, p.peak_valuation_eur
        ORDER BY p.peak_valuation_eur DESC
        LIMIT 50
    """,
    "OP2": """
        PROFILE
        MATCH (p:Player)-[:CURRENTLY_AT]->(c:Club {club_id: 6195})
        RETURN p.full_name, p.peak_valuation_eur
        ORDER BY p.peak_valuation_eur DESC
        LIMIT 5
    """,
    "OPM1": """
        PROFILE
        MATCH (m:Match)-[:HOME_TEAM|AWAY_TEAM]->(c:Club {club_id: 6195})
        WHERE m.season = 2023
        RETURN m.game_id, m.date
        ORDER BY m.date
    """,
}


def access_ops(node, ops=None):
    if ops is None:
        ops = []
    if not node:
        return ops
    op = node.get("operatorType", "?")
    ops.append(
        {
            "op": op.split("@")[0],
            "dbHits": node.get("dbHits"),
            "rows": node.get("rows"),
            "details": (node.get("args") or {}).get("Details"),
        }
    )
    for ch in node.get("children") or []:
        access_ops(ch, ops)
    return ops


def main(tag: str):
    driver = GraphDatabase.driver(URI, auth=(USER, PASSWORD))
    with driver.session() as session:
        for name, q in QUERIES.items():
            result = session.run(q)
            data = list(result)
            summary = result.consume()
            profile = summary.profile or {}
            args = profile.get("args") or {}
            text = args.get("string-representation") or str(profile)
            ms = None
            if summary.result_available_after is not None:
                ms = summary.result_available_after + (
                    summary.result_consumed_after or 0
                )
            ops = access_ops(profile)
            leaf = next(
                (
                    o
                    for o in reversed(ops)
                    if "Scan" in o["op"] or "Seek" in o["op"] or "Index" in o["op"]
                ),
                ops[-1] if ops else {"op": "?", "dbHits": None},
            )
            total_hits = sum(o["dbHits"] or 0 for o in ops)
            path = OUT / f"{name}_{tag}.txt"
            path.write_text(
                f"QUERY {name} ({tag})\n"
                f"result_rows={len(data)}\n"
                f"ms≈{ms}\n"
                f"access_operator={leaf['op']}\n"
                f"access_dbHits={leaf['dbHits']}\n"
                f"sum_dbHits={total_hits}\n\n"
                f"{text}\n",
                encoding="utf-8",
            )
            print(
                f"{path.name}: ms={ms} access={leaf['op']} "
                f"dbHits={leaf['dbHits']} sum={total_hits}"
            )
    driver.close()


if __name__ == "__main__":
    import sys

    tag = sys.argv[1] if len(sys.argv) > 1 else "run"
    main(tag)
