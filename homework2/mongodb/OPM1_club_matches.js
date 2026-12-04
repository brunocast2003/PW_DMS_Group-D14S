// OP-M1 – Partite di un club in una stagione (collezione matches / McTominay)
db.matches.find(
  {
    season: 2023,
    $or: [{ "home_club.club_id": 6195 }, { "away_club.club_id": 6195 }]
  },
  { game_id: 1, date: 1, round: 1, home_club: 1, away_club: 1 }
).sort({ date: 1 });
