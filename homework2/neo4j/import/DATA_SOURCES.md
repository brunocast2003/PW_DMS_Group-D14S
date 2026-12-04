# Sorgenti JSON (aggiornate)

Mettere questi file in `HW2_DATA_DIR` (default: `C:\Users\carlo\Downloads`):

| File | Contenuto |
|------|-----------|
| `players.json` | Here we Go – giocatori |
| `clubs.json` | Here we Go – club |
| `McTomminay.Matches.json` | McTominay – partite + events |
| `McTomminay.Player_Stats.json` | McTominay – appearances/stats |

Poi: `python neo4j/import/scripts/export_csv_from_json.py`
