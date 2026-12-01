// AGG1: Distribuzione dei gol per fasce di 15 minuti in Serie A ("IT1"), stagione 2022
db.Matches.aggregate([
  {
    $match: {
      competition_id: "IT1",
      season: 2022
    }
  },
  { $unwind: "$events" },
  {
    $match: {
      "events.type": "Goals",
      "events.minute": { $ne: null }
    }
  },
  {
    $group: {
      _id: {
        $multiply: [
          { $floor: { $divide: ["$events.minute", 15] } },
          15
        ]
      },
      total_goals: { $sum: 1 }
    }
  },
  { $sort: { _id: 1 } },
  {
    $project: {
      _id: 0,
      minute_bucket_start: "$_id",
      total_goals: 1
    }
  }
]).toArray();