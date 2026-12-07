db.Game_Lineups.updateMany({}, [
  {
    $set: {
      game_id: { $convert: { input: "$game_id", to: "int", onError: null, onNull: null } },
      player_id: { $convert: { input: "$player_id", to: "int", onError: null, onNull: null } },
      club_id: { $convert: { input: "$club_id", to: "int", onError: null, onNull: null } },
      date: { $convert: { input: "$date", to: "date", onError: null, onNull: null } },
      number: {
        $let: {
          vars: {
            num: {
              $convert: {
                input: { $convert: { input: "$number", to: "double", onError: null, onNull: null } },
                to: "int", onError: null, onNull: null
              }
            }
          },
          in: {
            $cond: [
              { $and: [{ $gte: ["$$num", 1] }, { $lte: ["$$num", 99] }] },
              "$$num",
              null
            ]
          }
        }
      },
      type: { $cond: [{ $in: ["$type", ["", "-"]] }, null, "$type"] },
      position: { $cond: [{ $in: ["$position", ["", "-"]] }, null, "$position"] },
      team_captain: {
        $cond: [
          { $in: ["$team_captain", ["1", 1, true]] },
          true,
          false
        ]
      }
    }
  }
]);