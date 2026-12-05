// use("Soccer_Project_DMS");

db.Matches.insertOne({
  game_id: 9000001,
  competition_id: "IT1",
  competition_type: "domestic_league",
  season: 2026,
  round: "14. Matchday",
  date: ISODate("2026-11-29T20:45:00Z"),
  stadium: "San Siro",
  home_club: { club_id: 46, name: "Inter Milan", goals: 1 },
  away_club: { club_id: 6195, name: "SSC Napoli", goals: 1 },
  events: [
    {
      game_event_id: "ev_9000001_1",
      minute: 18,
      type: "Goals",
      club_id: 46,
      player_id: 318528,
      description: "Header"
    }
  ]
});