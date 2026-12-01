db.matches.insertOne({
  game_id: 1042,
  competition_id: "IT1",
  season: 1899,                // sotto il minimo (1900)
  date: "2026-12-01",          // stringa invece del formato Dates
  home_club: {
    club_id: 5,
    name: "Milan",
    goals: -1                  // valore negativo
  },
  away_club: {
    club_id: 12,
    name: "Inter"              // manca il campo 'goals'
  },
  events: []
})