// AGG2: Classifica Top 10 marcatori in Serie A ("IT1") per la stagione 2022 tramite $lookup su Matches
db.Player_Stats.aggregate([
  {
    $match: {
      competition_id: "IT1",
      goals: { $gt: 0 }
    }
  },
  {
    $lookup: {
      from: "Matches",
      localField: "game_id",
      foreignField: "game_id",
      as: "match_info"
    }
  },
  { $unwind: "$match_info" },
  {
    $match: {
      "match_info.season": 2022
    }
  },
  {
    $group: {
      _id: "$player_id",
      player_name: { $first: "$player_name" },
      total_goals: { $sum: "$goals" },
      total_assists: { $sum: "$assists" }
    }
  },
  { $sort: { total_goals: -1, total_assists: -1 } },
  { $limit: 10 },
  {
    $project: {
      _id: 0,
      player_id: "$_id",
      player_name: 1,
      total_goals: 1,
      total_assists: 1
    }
  }
]).toArray();