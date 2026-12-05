# ATTENZIONE: questo file funziona solo se sono presenti i file .csv grezzi
# questa operazione di conversione potrebbe richiedere tempo
import csv
import json
import os

base_dir = os.path.dirname(os.path.abspath(__file__))

raw_dir = os.path.join(base_dir, "raw")
json_dir = os.path.join(base_dir, "json")

os.makedirs(json_dir, exist_ok=True)

files = [
    ("game_lineups.csv", "Game_Lineups.json"),
    ("games.csv", "Games.json"),
    ("appearances.csv", "Appearances.json"),
    ("game_events.csv", "Game_Events.json"),
]

for csv_name, json_name in files:
    csv_path = os.path.join(raw_dir, csv_name)
    json_path = os.path.join(json_dir, json_name)
    
    with open(csv_path, "r", encoding="utf-8") as csv_file:
        data = list(csv.DictReader(csv_file))
    
    with open(json_path, "w", encoding="utf-8") as json_file:
        json.dump(data, json_file, ensure_ascii=False, indent=4)

print("Conversione completata")