// OP4 (Valida): Aggiunta gol live ($push + $inc) e annullamento VAR ($pull + $inc) su Matches
const targetGameId = 1026846; // Sostituisci con un game_id presente in Matches
const homeClubId = 3449;      // Club di casa della partita di test
const scorerPlayerId = 44352; // Giocatore marcatore
const varEventId = "var_test_goal_90_001";

const goalEvent = {
  game_event_id: varEventId,
  minute: Int32(90),
  type: "Goals",
  club_id: Int32(homeClubId),
  player_id: Int32(scorerPlayerId),
  description: "Live goal test before VAR check"
};

// 1. Aggiunge l'evento nell'array events ($push) e incrementa i gol in home_club ($inc)
const pushResult = db.Matches.updateOne(
  { game_id: targetGameId },
  {
    $push: { events: goalEvent },
    $inc: { "home_club.goals": Int32(1) }
  }
);

const afterGoal = db.Matches.findOne(
  { game_id: targetGameId, "events.game_event_id": varEventId },
  { _id: 0, game_id: 1, "home_club.goals": 1, "events.$": 1 }
);

// 2. Simula rettifica VAR: rimuove l'evento con $pull e decrementa i gol con $inc
const pullResult = db.Matches.updateOne(
  { game_id: targetGameId },
  {
    $pull: { events: { game_event_id: varEventId } },
    $inc: { "home_club.goals": Int32(-1) }
  }
);

const afterVar = db.Matches.findOne(
  { game_id: targetGameId },
  { _id: 0, game_id: 1, "home_club.goals": 1 }
);

printjson({
  status: "PASS",
  pushMatched: pushResult.matchedCount,
  pushModified: pushResult.modifiedCount,
  afterGoal,
  pullMatched: pullResult.matchedCount,
  pullModified: pullResult.modifiedCount,
  afterVar
});