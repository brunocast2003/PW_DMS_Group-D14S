// use("Soccer_Project_DMS");

// === 1. Indice univoco su Matches.game_id ===
// Serve OP1 (tabellino gara), OP4 (rettifiche live/VAR) e OP5 (insert/upsert).
const idx1 = db.Matches.createIndex(
  { game_id: 1 },
  { unique: true, name: "game_id_1" }
);
printjson({ collection: "Matches", indexCreated: idx1 });

// === 2. Indice composto ESR su Player_Stats ===
// Serve OP2 (storico giocatore ordinato per data) e OP6 su ~1,89M documenti.
// Equality: player_id | Sort: date: -1 | Range: goals: -1
const idx2 = db.Player_Stats.createIndex(
  { player_id: 1, date: -1, goals: -1 },
  { name: "player_id_1_date_-1_goals_-1" }
);
printjson({ collection: "Player_Stats", indexCreated: idx2 });

// === 3. Indice composto ESR su Matches ===
// Serve OP3 (calendario e risultati) e OP6.
// Equality: competition_id | Sort: date: -1 | Range: season: 1
const idx3 = db.Matches.createIndex(
  { competition_id: 1, date: -1, season: 1 },
  { name: "competition_id_1_date_-1_season_1" }
);
printjson({ collection: "Matches", indexCreated: idx3 });

// === 4. Indice di supporto alle join su Player_Stats.game_id ===
// Ottimizza il recupero delle formazioni/statistiche per gara (OP1) e il $lookup (OP6).
const idx4 = db.Player_Stats.createIndex(
  { game_id: 1 },
  { name: "game_id_1" }
);
printjson({ collection: "Player_Stats", indexCreated: idx4 });

// === 5. Rimozione eventuale indice scartato ({ yellow_cards: 1 } - bassa selettività) ===
try {
  db.Player_Stats.dropIndex({ yellow_cards: 1 });
  print("Indice scartato { yellow_cards: 1 } rimosso da Player_Stats.");
} catch (e) {
  print("Indice scartato { yellow_cards: 1 } non presente su Player_Stats.");
}

printjson({
  Matches_indexes: db.Matches.getIndexes(),
  Player_Stats_indexes: db.Player_Stats.getIndexes()
});