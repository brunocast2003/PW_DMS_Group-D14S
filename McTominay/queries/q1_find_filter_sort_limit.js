// Q1: Partite di Serie A ("IT1") dal 2020 in poi con almeno 40.000 spettatori
// e almeno 3 gol segnati da una delle due squadre, ordinate per data DESC (top 10)
db.Matches.find(
  {
    $and: [
      { competition_id: "IT1" },
      { season: { $gte: 2020 } },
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