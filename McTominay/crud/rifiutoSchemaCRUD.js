// use("Soccer_Project_DMS");

// Deve fallire per type non valido nell'enum di events e gol negativi
db.Matches.updateOne(
  { game_id: 4361369 },
  {
    $push: {
      events: {
        game_event_id: "bad_ev",
        minute: 150,          // viola maximum: 130
        type: "OffsideGoal",  // viola enum
        club_id: 46,
        player_id: 318528
      }
    }
  }
);