db.Player_Stats.insertOne({
  game_id: 1042,
  player_id: 78,
  club_id: 5,
  date: ISODate("2026-12-01"),
  lineup_type: "bench",          // valore non ammesso nell'enum
  number: 100,                   // supera il massimo (99)
  team_captain: "true",          // stringa invece di booleano
  minutes_played: 140,           // supera il massimo (130)
  goals: 1,
  assists: 0,
  yellow_cards: 3                // supera il massimo (2)
  // manca il campo obbligatorio 'red_cards'
})