"""
Export flattened CSV files for Neo4j LOAD CSV from the 4 updated JSON dumps.
Streaming: does not load entire arrays into memory.

Default input paths (override with env HW2_DATA_DIR):
  Downloads/players.json, clubs.json, McTomminay.Matches.json, McTomminay.Player_Stats.json
"""
from __future__ import annotations

import csv
import os
import sys
from pathlib import Path

import ijson

DATA_DIR = Path(os.environ.get("HW2_DATA_DIR", r"C:\Users\carlo\Downloads"))
OUT_DIR = Path(__file__).resolve().parents[1] / "csv"

PLAYERS = DATA_DIR / "players.json"
CLUBS = DATA_DIR / "clubs.json"
MATCHES = DATA_DIR / "McTomminay.Matches.json"
STATS = DATA_DIR / "McTomminay.Player_Stats.json"

# Optional caps for a lighter demo import (0 = no limit)
LIMIT_PLAYERS = int(os.environ.get("LIMIT_PLAYERS", "0"))
LIMIT_MATCHES = int(os.environ.get("LIMIT_MATCHES", "0"))
LIMIT_STATS = int(os.environ.get("LIMIT_STATS", "0"))


def oid(v):
    if isinstance(v, dict) and "$oid" in v:
        return v["$oid"]
    return v


def as_date(v):
    if v is None:
        return ""
    if isinstance(v, dict) and "$date" in v:
        return str(v["$date"])[:10]
    return str(v)[:10]


def open_csv(name, fieldnames):
    path = OUT_DIR / name
    f = path.open("w", encoding="utf-8", newline="")
    w = csv.DictWriter(f, fieldnames=fieldnames, extrasaction="ignore")
    w.writeheader()
    return f, w


def export_clubs():
    fields = [
        "club_id",
        "name",
        "competition_id",
        "market_value_eur",
        "squad_size",
        "average_age",
        "foreigners_percentage",
        "stadium_name",
        "stadium_capacity",
        "lon",
        "lat",
    ]
    f, w = open_csv("clubs.csv", fields)
    n = 0
    comps = set()
    with PLAYERS.open("rb") if False else CLUBS.open("rb") as raw:
        for doc in ijson.items(raw, "item"):
            loc = (doc.get("stadium") or {}).get("location") or {}
            coords = loc.get("coordinates") or [None, None]
            ss = doc.get("squad_stats") or {}
            st = doc.get("stadium") or {}
            cid = doc.get("competition_id")
            if cid:
                comps.add(str(cid))
            w.writerow(
                {
                    "club_id": doc.get("_id"),
                    "name": doc.get("name"),
                    "competition_id": cid or "",
                    "market_value_eur": doc.get("market_value_eur") or 0,
                    "squad_size": ss.get("squad_size") or 0,
                    "average_age": ss.get("average_age") or "",
                    "foreigners_percentage": ss.get("foreigners_percentage") or "",
                    "stadium_name": st.get("name") or "",
                    "stadium_capacity": st.get("capacity") or 0,
                    "lon": coords[0] if coords else "",
                    "lat": coords[1] if len(coords) > 1 else "",
                }
            )
            n += 1
    f.close()
    # competitions from clubs
    cf, cw = open_csv("competitions.csv", ["competition_id"])
    for c in sorted(comps):
        cw.writerow({"competition_id": c})
    cf.close()
    print(f"clubs.csv: {n}  competitions.csv: {len(comps)}")
    return n, comps


def export_players():
    p_fields = [
        "player_id",
        "full_name",
        "date_of_birth",
        "country_of_birth",
        "citizenship",
        "height_in_cm",
        "foot",
        "position",
        "sub_position",
        "club_id",
        "contract_expires",
        "peak_valuation_eur",
    ]
    t_fields = [
        "player_id",
        "date",
        "season",
        "from_club_id",
        "to_club_id",
        "fee_eur",
        "valuation_at_transfer_eur",
    ]
    v_fields = ["player_id", "date", "value_eur", "club_id"]

    pf, pw = open_csv("players.csv", p_fields)
    tf, tw = open_csv("transfers.csv", t_fields)
    vf, vw = open_csv("valuations.csv", v_fields)

    n = nt = nv = 0
    with PLAYERS.open("rb") as raw:
        for doc in ijson.items(raw, "item"):
            bio = doc.get("bio") or {}
            prof = doc.get("profile") or {}
            pw.writerow(
                {
                    "player_id": doc.get("_id"),
                    "full_name": doc.get("full_name"),
                    "date_of_birth": bio.get("date_of_birth") or "",
                    "country_of_birth": bio.get("country_of_birth") or "",
                    "citizenship": bio.get("citizenship") or "",
                    "height_in_cm": bio.get("height_in_cm") or "",
                    "foot": bio.get("foot") or "",
                    "position": prof.get("position") or "",
                    "sub_position": prof.get("sub_position") or "",
                    "club_id": prof.get("club_id") or "",
                    "contract_expires": prof.get("contract_expires") or "",
                    "peak_valuation_eur": prof.get("peak_valuation_eur") or 0,
                }
            )
            n += 1
            for t in doc.get("transfers_history") or []:
                tw.writerow(
                    {
                        "player_id": doc.get("_id"),
                        "date": t.get("date") or "",
                        "season": t.get("season") or "",
                        "from_club_id": t.get("from_club_id") or "",
                        "to_club_id": t.get("to_club_id") or "",
                        "fee_eur": t.get("fee_eur") if t.get("fee_eur") is not None else "",
                        "valuation_at_transfer_eur": t.get("valuation_at_transfer_eur")
                        if t.get("valuation_at_transfer_eur") is not None
                        else "",
                    }
                )
                nt += 1
            for v in doc.get("market_valuations") or []:
                vw.writerow(
                    {
                        "player_id": doc.get("_id"),
                        "date": v.get("date") or "",
                        "value_eur": v.get("value_eur") if v.get("value_eur") is not None else "",
                        "club_id": v.get("club_id") or "",
                    }
                )
                nv += 1
            if LIMIT_PLAYERS and n >= LIMIT_PLAYERS:
                break
            if n % 10000 == 0:
                print(f"  players… {n}")
    pf.close()
    tf.close()
    vf.close()
    print(f"players.csv: {n}  transfers.csv: {nt}  valuations.csv: {nv}")
    return n, nt, nv


def export_matches(known_comps: set[str]):
    m_fields = [
        "game_id",
        "competition_id",
        "season",
        "date",
        "round",
        "stadium",
        "attendance",
        "referee",
        "home_club_id",
        "away_club_id",
        "home_goals",
        "away_goals",
    ]
    e_fields = [
        "game_id",
        "game_event_id",
        "minute",
        "type",
        "club_id",
        "player_id",
        "player_in_id",
        "player_assist_id",
        "description",
    ]
    mf, mw = open_csv("matches.csv", m_fields)
    ef, ew = open_csv("events.csv", e_fields)
    n = ne = 0
    with MATCHES.open("rb") as raw:
        for doc in ijson.items(raw, "item"):
            home = doc.get("home_club") or {}
            away = doc.get("away_club") or {}
            cid = doc.get("competition_id") or ""
            if cid:
                known_comps.add(str(cid))
            mw.writerow(
                {
                    "game_id": doc.get("game_id"),
                    "competition_id": cid,
                    "season": doc.get("season") or "",
                    "date": as_date(doc.get("date")),
                    "round": doc.get("round") or "",
                    "stadium": doc.get("stadium") or "",
                    "attendance": doc.get("attendance") or "",
                    "referee": doc.get("referee") or "",
                    "home_club_id": home.get("club_id") or "",
                    "away_club_id": away.get("club_id") or "",
                    "home_goals": home.get("goals") if home.get("goals") is not None else "",
                    "away_goals": away.get("goals") if away.get("goals") is not None else "",
                }
            )
            n += 1
            for ev in doc.get("events") or []:
                ew.writerow(
                    {
                        "game_id": doc.get("game_id"),
                        "game_event_id": ev.get("game_event_id") or "",
                        "minute": ev.get("minute") if ev.get("minute") is not None else "",
                        "type": ev.get("type") or "",
                        "club_id": ev.get("club_id") or "",
                        "player_id": ev.get("player_id") or "",
                        "player_in_id": ev.get("player_in_id") or "",
                        "player_assist_id": ev.get("player_assist_id") or "",
                        "description": (ev.get("description") or "").replace("\n", " ")[:500],
                    }
                )
                ne += 1
            if LIMIT_MATCHES and n >= LIMIT_MATCHES:
                break
            if n % 20000 == 0:
                print(f"  matches… {n}")
    mf.close()
    ef.close()
    # rewrite competitions with match comps too
    cf, cw = open_csv("competitions.csv", ["competition_id"])
    for c in sorted(known_comps):
        cw.writerow({"competition_id": c})
    cf.close()
    print(f"matches.csv: {n}  events.csv: {ne}  competitions.csv: {len(known_comps)}")
    return n, ne


def export_stats():
    fields = [
        "game_id",
        "player_id",
        "club_id",
        "competition_id",
        "date",
        "minutes_played",
        "goals",
        "assists",
        "yellow_cards",
        "red_cards",
        "lineup_type",
        "position",
        "number",
        "team_captain",
    ]
    f, w = open_csv("appearances.csv", fields)
    n = 0
    with STATS.open("rb") as raw:
        for doc in ijson.items(raw, "item"):
            w.writerow(
                {
                    "game_id": doc.get("game_id"),
                    "player_id": doc.get("player_id"),
                    "club_id": doc.get("club_id") or "",
                    "competition_id": doc.get("competition_id") or "",
                    "date": as_date(doc.get("date")),
                    "minutes_played": doc.get("minutes_played")
                    if doc.get("minutes_played") is not None
                    else "",
                    "goals": doc.get("goals") or 0,
                    "assists": doc.get("assists") or 0,
                    "yellow_cards": doc.get("yellow_cards") or 0,
                    "red_cards": doc.get("red_cards") or 0,
                    "lineup_type": doc.get("lineup_type") or "",
                    "position": doc.get("position") or "",
                    "number": doc.get("number") or "",
                    "team_captain": bool(doc.get("team_captain")),
                }
            )
            n += 1
            if LIMIT_STATS and n >= LIMIT_STATS:
                break
            if n % 100000 == 0:
                print(f"  appearances… {n}")
    f.close()
    print(f"appearances.csv: {n}")
    return n


def main():
    for p in (PLAYERS, CLUBS, MATCHES, STATS):
        if not p.exists():
            print("MISSING:", p, file=sys.stderr)
            sys.exit(1)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    print("OUT:", OUT_DIR)
    _, comps = export_clubs()
    export_players()
    export_matches(comps)
    export_stats()
    print("DONE")


if __name__ == "__main__":
    main()
