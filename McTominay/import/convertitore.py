import csv
import json

# nota: il nome è stato cambiato singolarmente ogni volta per ognuna delle collezioni da convertire
# fogli/{nomefile}.csv

with open("fogli/game_lineups.csv", "r", encoding="utf-8") as file:
    reader = csv.DictReader(file)
    games = list(reader)

with open("fogli/game_lineups.json", "w", encoding="utf-8") as file:
    json.dump(games, file, ensure_ascii=False, indent=4)

print("Conversione completata")