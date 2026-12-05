db.Game_Events.updateMany({}, [
  {
    $set: {
      game_id: { $convert: { input: "$game_id", to: "int", onError: null, onNull: null } },
      date: { $convert: { input: "$date", to: "date", onError: null, onNull: null } },
      minute: { $convert: { input: "$minute", to: "int", onError: null, onNull: null } },
      club_id: { $convert: { input: "$club_id", to: "int", onError: null, onNull: null } },
      player_id: { $convert: { input: "$player_id", to: "int", onError: null, onNull: null } },
      player_in_id: {
        $convert: {
          input: { $convert: { input: "$player_in_id", to: "double", onError: null, onNull: null } },
          to: "int", onError: null, onNull: null
        }
      },
      player_assist_id: {
        $convert: {
          input: { $convert: { input: "$player_assist_id", to: "double", onError: null, onNull: null } },
          to: "int", onError: null, onNull: null
        }
      },
      description: {
        $cond: [
          { $in: ["$description", ["", "-"]] },
          null,
          { $trim: { input: "$description", chars: " ," } }
        ]
      }
    }
  }
]);
