db.Games.updateMany({}, [
  {
    $set: {
      game_id: { $convert: { input: "$game_id", to: "int", onError: null, onNull: null } },
      season: { $convert: { input: "$season", to: "int", onError: null, onNull: null } },
      date: { $convert: { input: "$date", to: "date", onError: null, onNull: null } },
      home_club_id: { $convert: { input: "$home_club_id", to: "int", onError: null, onNull: null } },
      away_club_id: { $convert: { input: "$away_club_id", to: "int", onError: null, onNull: null } },
      home_club_goals: { $convert: { input: "$home_club_goals", to: "int", onError: 0, onNull: 0 } },
      away_club_goals: { $convert: { input: "$away_club_goals", to: "int", onError: 0, onNull: 0 } },
      home_club_position: {
        $convert: {
          input: { $convert: { input: "$home_club_position", to: "double", onError: null, onNull: null } },
          to: "int", onError: null, onNull: null
        }
      },
      away_club_position: {
        $convert: {
          input: { $convert: { input: "$away_club_position", to: "double", onError: null, onNull: null } },
          to: "int", onError: null, onNull: null
        }
      },
      attendance: {
        $convert: {
          input: { $convert: { input: "$attendance", to: "double", onError: null, onNull: null } },
          to: "int", onError: null, onNull: null
        }
      },
      // Stringhe opzionali: se vuote o "-" diventano null per essere rimosse da $$REMOVE
      round: { $cond: [{ $in: ["$round", ["", "-"]] }, null, "$round"] },
      stadium: { $cond: [{ $in: ["$stadium", ["", "-"]] }, null, "$stadium"] },
      referee: { $cond: [{ $in: ["$referee", ["", "-"]] }, null, "$referee"] },
      url: { $cond: [{ $in: ["$url", ["", "-"]] }, null, "$url"] },
      home_club_manager_name: { $cond: [{ $in: ["$home_club_manager_name", ["", "-"]] }, null, "$home_club_manager_name"] },
      away_club_manager_name: { $cond: [{ $in: ["$away_club_manager_name", ["", "-"]] }, null, "$away_club_manager_name"] },
      home_club_formation: { $cond: [{ $in: ["$home_club_formation", ["", "-"]] }, null, "$home_club_formation"] },
      away_club_formation: { $cond: [{ $in: ["$away_club_formation", ["", "-"]] }, null, "$away_club_formation"] }
    }
  }
]);
