// OP11 – 3 livelli Player → Match → Club → Competition (approssimazione Mongo)
db.player_stats.aggregate([
  { $match: { player_id: 88755 } },
  { $lookup: { from: "matches", localField: "game_id", foreignField: "game_id", as: "m" } },
  { $unwind: "$m" },
  {
    $project: {
      game_id: 1,
      club_id: 1,
      competition_id: "$m.competition_id",
      home: "$m.home_club",
      away: "$m.away_club"
    }
  },
  { $lookup: { from: "clubs", localField: "club_id", foreignField: "_id", as: "club" } },
  { $limit: 50 }
]);
