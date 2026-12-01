// Q3: Presenze in Player_Stats con almeno 75 minuti giocati,
// 1 o 2 cartellini gialli ($in) nell'anno solare 2022, ordinate per data DESC
db.Player_Stats.find(
  {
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
    player_name: 1,
    date: 1,
    minutes_played: 1,
    yellow_cards: 1,
    red_cards: 1
  }
)
  .sort({ date: -1 })
  .limit(20)
  .toArray();