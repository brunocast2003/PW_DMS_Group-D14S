// AGG3: Confronto rendimento medio (minuti, gol, assist) tra titolari e subentrati in Serie A ("IT1")
db.Player_Stats.aggregate([
  {
    $match: {
      competition_id: "IT1",
      lineup_type: { $in: ["starting_lineup", "substitutes"] },
      minutes_played: { $gte: 0 }
    }
  },
  {
    $group: {
      _id: "$lineup_type",
      appearances_count: { $sum: 1 },
      avg_minutes: { $avg: "$minutes_played" },
      total_goals: { $sum: "$goals" },
      total_assists: { $sum: "$assists" }
    }
  },
  {
    $project: {
      _id: 0,
      lineup_type: "$_id",
      appearances_count: 1,
      avg_minutes: { $round: ["$avg_minutes", 2] },
      total_goals: 1,
      total_assists: 1
    }
  }
], { allowDiskUse: true }).toArray();