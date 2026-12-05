// use("Soccer_Project_DMS");

// === 1. Indice univoco su Matches.game_id ===
const idx1 = db.Matches.createIndex(
  { game_id: 1 },
  { unique: true, name: "game_id_1" }
);
printjson({ collection: "Matches", indexCreated: idx1 });

// === 2. Indice composto ESR su Player_Stats ===
const idx2 = db.Player_Stats.createIndex(
  { player_id: 1, date: -1, goals: -1 },
  { name: "player_id_1_date_-1_goals_-1" }
);
printjson({ collection: "Player_Stats", indexCreated: idx2 });

// === 3. Indice composto ESR su Matches ===
const idx3 = db.Matches.createIndex(
  { competition_id: 1, date: -1, season: 1 },
  { name: "competition_id_1_date_-1_season_1" }
);
printjson({ collection: "Matches", indexCreated: idx3 });

// === 4. Indice di supporto alle join su Player_Stats.game_id ===
const idx4 = db.Player_Stats.createIndex(
  { game_id: 1 },
  { name: "game_id_1" }
);
printjson({ collection: "Player_Stats", indexCreated: idx4 });

printjson({
  Matches_indexes: db.Matches.getIndexes(),
  Player_Stats_indexes: db.Player_Stats.getIndexes()
});