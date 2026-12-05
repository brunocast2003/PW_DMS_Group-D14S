db.Appearances.updateMany({}, [
  {
    $set: {
      game_id: { $convert: { input: "$game_id", to: "int", onError: null, onNull: null } },
      player_id: { $convert: { input: "$player_id", to: "int", onError: null, onNull: null } },
      player_club_id: { $convert: { input: "$player_club_id", to: "int", onError: null, onNull: null } },
      player_current_club_id: {
        $convert: {
          input: { $convert: { input: "$player_current_club_id", to: "double", onError: null, onNull: null } },
          to: "int", onError: null, onNull: null
        }
      },
      date: { $convert: { input: "$date", to: "date", onError: null, onNull: null } },
      yellow_cards: { $convert: { input: "$yellow_cards", to: "int", onError: 0, onNull: 0 } },
      red_cards: { $convert: { input: "$red_cards", to: "int", onError: 0, onNull: 0 } },
      goals: { $convert: { input: "$goals", to: "int", onError: 0, onNull: 0 } },
      assists: { $convert: { input: "$assists", to: "int", onError: 0, onNull: 0 } },
      minutes_played: { $convert: { input: "$minutes_played", to: "int", onError: 0, onNull: 0 } }
    }
  }
]);
