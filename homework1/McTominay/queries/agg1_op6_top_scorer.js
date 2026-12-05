// use("Soccer_Project_DMS");

db.Matches.aggregate([
  { $match: { competition_id: "IT1", season: 2022 } },
  {
    $lookup: {
      from: "Player_Stats",
      let: { g_id: "$game_id" },
      pipeline: [
        {
          $match: {
            $expr: {
              $and: [
                { $eq: ["$game_id", "$$g_id"] },
                { $gt: ["$goals", 0] }
              ]
            }
          }
        },
        { $project: { _id: 0, player_id: 1, player_name: 1, goals: 1, assists: 1 } }
      ],
      as: "scorers"
    }
  },
  { $unwind: "$scorers" },
  {
    $group: {
      _id: {
        player_id: "$scorers.player_id",
        calciatore: "$scorers.player_name",
        competizione: "$competition_id",
        season: "$season"
      },
      gol: { $sum: "$scorers.goals" },
      assist: { $sum: "$scorers.assists" }
    }
  },
  { $sort: { gol: -1, assist: -1 } },
  {
    $project: {
      _id: 0,
      competizione: "$_id.competizione",
      anno: { $add: ["$_id.season", 1] },
      calciatore: "$_id.calciatore",
      gol: 1,
      assist: 1
    }
  },
  { $limit: 10 }
]);