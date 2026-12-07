// use("Soccer_Project_DMS");

db.Player_Stats.aggregate([
  { $match: { player_id: 56416 } },
  {
    $group: {
      _id: "$competition_id",
      presenze_totali: { $sum: 1 },
      da_titolare: {
        $sum: { $cond: [{ $eq: ["$lineup_type", "starting_lineup"] }, 1, 0] }
      },
      minuti_giocati: { $sum: "$minutes_played" },
      gol: { $sum: "$goals" },
      assist: { $sum: "$assists" },
      ammonizioni: { $sum: "$yellow_cards" }
    }
  },
  {
    $project: {
      _id: 0,
      competizione: "$_id",
      presenze_totali: 1,
      da_titolare: 1,
      minuti_giocati: 1,
      gol: 1,
      assist: 1,
      media_gol_partita: {
        $round: [{ $divide: ["$gol", "$presenze_totali"] }, 2]
      }
    }
  },
  { $sort: { presenze_totali: -1 } }
]);