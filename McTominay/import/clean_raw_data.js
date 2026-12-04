// Script ETL di pulizia, normalizzazione null e casting tipi BSON sulle 4 collezioni grezze
// use("Soccer_Project_DMS");

// === 1. Pulizia e casting tipi su Games ===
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

// === 2. Pulizia e casting tipi su Game_Events ===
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

// === 3. Pulizia e casting tipi su Appearances ===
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

// === 4. Pulizia e casting tipi su Game_Lineups ===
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