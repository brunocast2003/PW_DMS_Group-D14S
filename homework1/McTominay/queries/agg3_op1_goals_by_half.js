// use("Soccer_Project_DMS");

db.Matches.aggregate([
  { $match: { competition_id: "IT1", season: 2022 } },
  { $unwind: "$events" },
  { $match: { "events.type": "Goals" } },
  {
    $group: {
      _id: {
        $cond: [{ $lte: ["$events.minute", 45] }, "Primo Tempo (1'-45')", "Secondo Tempo (46'+)"]
      },
      totale_gol: { $sum: 1 },
      minuto_medio: { $avg: "$events.minute" }
    }
  },
  {
    $project: {
      _id: 0,
      fase_gara: "$_id",
      totale_gol: 1,
      minuto_medio: { $round: ["$minuto_medio", 1] }
    }
  },
  { $sort: { fase_gara: 1 } }
]);