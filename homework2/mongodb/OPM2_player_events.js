// OP-M2 – Eventi gol di un giocatore (array events nei match, oppure player_stats)
db.matches.aggregate([
  { $unwind: "$events" },
  { $match: { "events.type": "Goals", "events.player_id": 88755 } },
  { $project: { game_id: 1, date: 1, competition_id: 1, minute: "$events.minute", description: "$events.description" } },
  { $sort: { date: 1 } }
]);
