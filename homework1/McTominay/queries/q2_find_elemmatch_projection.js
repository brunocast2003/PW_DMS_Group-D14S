// Q2: Partite casalinghe del Napoli (club_id: 6195) nella stagione 2022
// in cui Kvaratskhelia (player_id: 502670) ha segnato un gol (vincolato sullo stesso evento con $elemMatch)
db.Matches.find(
  {
    "home_club.club_id": 6195,
    season: 2022,
    events: {
      $elemMatch: {
        type: "Goals",
        player_id: 502670
      }
    }
  },
  {
    _id: 0,
    game_id: 1,
    date: 1,
    "home_club.name": 1,
    "home_club.goals": 1,
    "away_club.name": 1,
    "away_club.goals": 1,
    "events.$": 1
  }
).toArray();