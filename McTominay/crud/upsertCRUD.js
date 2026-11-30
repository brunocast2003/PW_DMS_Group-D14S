// use("Soccer_Project_DMS");

db.Player_Stats.updateOne(
  { game_id: 9000001, player_id: 318528 },
  {
    $set: {
      player_name: "Scott McTominay",
      club_id: 46,
      competition_id: "IT1",
      date: ISODate("2026-11-29T20:45:00Z"),
      lineup_type: "starting_lineup",
      position: "Central Midfield",
      number: 8,
      team_captain: false,
      minutes_played: 90,
      goals: 1,
      assists: 0,
      yellow_cards: 0,
      red_cards: 0
    }
  },
  { upsert: true }
);