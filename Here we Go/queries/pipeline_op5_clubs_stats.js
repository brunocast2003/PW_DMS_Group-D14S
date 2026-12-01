// Pipeline B – OP5: stats stadi/rosa per campionato
db.clubs.aggregate([
  { $match: { competition_id: "IT1" } },
  {
    $group: {
      _id: "$competition_id",
      n_clubs: { $sum: 1 },
      avg_capacity: { $avg: "$stadium.capacity" },
      max_capacity: { $max: "$stadium.capacity" },
      avg_squad_size: { $avg: "$squad_stats.squad_size" }
    }
  },
  { $sort: { _id: 1 } }
]);
