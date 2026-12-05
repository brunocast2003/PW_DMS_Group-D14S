// Q3: Presenze del Napoli (club_id: 6195) nel 2022 con >= 75 minuti e 1 o 2 gialli ($gte, $lte, $in)
db.Player_Stats.find(
  {
    club_id: 6195,
    minutes_played: { $gte: 75 },
    yellow_cards: { $in: [1, 2] },
    date: {
      $gte: ISODate("2022-01-01T00:00:00.000Z"),
      $lte: ISODate("2022-12-31T23:59:59.999Z")
    }
  },
  {
    _id: 0,
    game_id: 1,
    player_id: 1,
    date: 1,
    minutes_played: 1,
    goals: 1,
    assists: 1,
    yellow_cards: 1
  }
)
  .sort({ date: -1, minutes_played: -1 })
  .limit(20)
  .toArray();