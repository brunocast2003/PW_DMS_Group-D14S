// Q1: Partite del Napoli (club_id: 6195, casa o trasferta, tutte le competizioni) dal 2017
// con almeno 40.000 spettatori e almeno 3 gol segnati da una delle due squadre (top 10 recenti)
db.Matches.find(
  {
    $and: [
      {
        $or: [
          { "home_club.club_id": 6195 },
          { "away_club.club_id": 6195 }
        ]
      },
      { season: { $gte: 2017 } },
      { attendance: { $gte: 40000 } },
      {
        $or: [
          { "home_club.goals": { $gte: 3 } },
          { "away_club.goals": { $gte: 3 } }
        ]
      }
    ]
  },
  {
    _id: 0,
    game_id: 1,
    competition_id: 1,
    season: 1,
    date: 1,
    attendance: 1,
    "home_club.name": 1,
    "home_club.goals": 1,
    "away_club.name": 1,
    "away_club.goals": 1
  }
)
  .sort({ date: -1 })
  .limit(10)
  .toArray();