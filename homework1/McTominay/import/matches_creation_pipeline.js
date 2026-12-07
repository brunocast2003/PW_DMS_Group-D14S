db.Games.aggregate([
  {
    $lookup: {
      from: "Game_Events",
      localField: "game_id",
      foreignField: "game_id",
      as: "raw_events"
    }
  },
  {
    $project: {
      _id: 0,
      game_id: 1,
      competition_id: 1,
      competition_type: 1,
      season: 1,
      round: { $ifNull: ["$round", "$$REMOVE"] },
      date: 1,
      stadium: { $ifNull: ["$stadium", "$$REMOVE"] },
      attendance: { $ifNull: ["$attendance", "$$REMOVE"] },
      referee: { $ifNull: ["$referee", "$$REMOVE"] },
      url: { $ifNull: ["$url", "$$REMOVE"] },
      home_club: {
        club_id: "$home_club_id",
        name: "$home_club_name",
        goals: "$home_club_goals",
        manager_name: { $ifNull: ["$home_club_manager_name", "$$REMOVE"] },
        formation: { $ifNull: ["$home_club_formation", "$$REMOVE"] }
      },
      away_club: {
        club_id: "$away_club_id",
        name: "$away_club_name",
        goals: "$away_club_goals",
        manager_name: { $ifNull: ["$away_club_manager_name", "$$REMOVE"] },
        formation: { $ifNull: ["$away_club_formation", "$$REMOVE"] }
      },
      events: {
        $map: {
          input: {
            $sortArray: {
              input: "$raw_events",
              sortBy: { minute: 1 }
            }
          },
          as: "ev",
          in: {
            game_event_id: "$$ev.game_event_id",
            minute: "$$ev.minute",
            type: "$$ev.type",
            club_id: "$$ev.club_id",
            player_id: "$$ev.player_id",
            description: { $ifNull: ["$$ev.description", "$$REMOVE"] },
            player_in_id: { $ifNull: ["$$ev.player_in_id", "$$REMOVE"] },
            player_assist_id: { $ifNull: ["$$ev.player_assist_id", "$$REMOVE"] }
          }
        }
      }
    }
  },
  {
    $out: "Matches"
  }
]);