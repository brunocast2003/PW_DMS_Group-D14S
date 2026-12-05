db.Appearances.aggregate([
  {
    $lookup: {
      from: "Game_Lineups",
      let: { g_id: "$game_id", p_id: "$player_id" },
      pipeline: [
        {
          $match: {
            $expr: {
              $and: [
                { $eq: ["$game_id", "$$g_id"] },
                { $eq: ["$player_id", "$$p_id"] }
              ]
            }
          }
        }
      ],
      as: "lineup_info"
    }
  },
  {
    $unwind: {
      path: "$lineup_info",
      preserveNullAndEmptyArrays: true
    }
  },
  {
    $project: {
      _id: 0,
      game_id: 1,
      player_id: 1,
      player_name: 1,
      club_id: "$player_club_id",
      competition_id: 1,
      date: 1,
      lineup_type: { $ifNull: ["$lineup_info.type", "$$REMOVE"] },
      position: { $ifNull: ["$lineup_info.position", "$$REMOVE"] },
      number: { $ifNull: ["$lineup_info.number", "$$REMOVE"] },
      team_captain: { $ifNull: ["$lineup_info.team_captain", "$$REMOVE"] },
      minutes_played: { $ifNull: ["$minutes_played", 0] },
      goals: { $ifNull: ["$goals", 0] },
      assists: { $ifNull: ["$assists", 0] },
      yellow_cards: { $ifNull: ["$yellow_cards", 0] },
      red_cards: { $ifNull: ["$red_cards", 0] }
    }
  },
  {
    $out: "Player_Stats"
  }
]);