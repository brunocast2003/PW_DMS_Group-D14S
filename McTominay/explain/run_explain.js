// Script per riprodurre la cattura dei piani di esecuzione .explain("executionStats")
// per le 3 operazioni chiave (OP1, OP2, OP3).
// Eseguito prima (senza indici secondari -> COLLSCAN) e dopo indexes/create_indexes.js (IXSCAN).

print("=== EXPLAIN OP1: Lookup partita per game_id su Matches ===");
const explainOp1 = db.Matches.find({ game_id: 2478605 }).explain("executionStats");
printjson({
  operation: "OP1 (game_id = 2478605)",
  winningStage: explainOp1.queryPlanner.winningPlan.stage,
  inputStage: explainOp1.queryPlanner.winningPlan.inputStage
    ? explainOp1.queryPlanner.winningPlan.inputStage.stage
    : null,
  nReturned: explainOp1.executionStats.nReturned,
  totalKeysExamined: explainOp1.executionStats.totalKeysExamined,
  totalDocsExamined: explainOp1.executionStats.totalDocsExamined,
  executionTimeMillis: explainOp1.executionStats.executionTimeMillis
});

print("=== EXPLAIN OP2: Ricerca presenze con gol di un calciatore su Player_Stats ===");
const explainOp2 = db.Player_Stats.find({
  player_id: 502670,
  goals: { $gte: 1 }
})
  .limit(10)
  .explain("executionStats");
printjson({
  operation: "OP2 (player_id = 502670, goals >= 1, limit 10)",
  winningStage: explainOp2.queryPlanner.winningPlan.stage,
  inputStage: explainOp2.queryPlanner.winningPlan.inputStage
    ? explainOp2.queryPlanner.winningPlan.inputStage.stage
    : null,
  nReturned: explainOp2.executionStats.nReturned,
  totalKeysExamined: explainOp2.executionStats.totalKeysExamined,
  totalDocsExamined: explainOp2.executionStats.totalDocsExamined,
  executionTimeMillis: explainOp2.executionStats.executionTimeMillis
});

print("=== EXPLAIN OP3: Calendario per competizione e range di stagione su Matches ===");
const explainOp3 = db.Matches.find({
  competition_id: "IT1",
  season: { $gte: 2020 }
}).explain("executionStats");
printjson({
  operation: "OP3 (competition_id = 'IT1', season >= 2020)",
  winningStage: explainOp3.queryPlanner.winningPlan.stage,
  inputStage: explainOp3.queryPlanner.winningPlan.inputStage
    ? explainOp3.queryPlanner.winningPlan.inputStage.stage
    : null,
  nReturned: explainOp3.executionStats.nReturned,
  totalKeysExamined: explainOp3.executionStats.totalKeysExamined,
  totalDocsExamined: explainOp3.executionStats.totalDocsExamined,
  executionTimeMillis: explainOp3.executionStats.executionTimeMillis
});
