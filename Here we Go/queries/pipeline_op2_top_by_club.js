// Pipeline A – OP2: top 5 peak valuation per club (es. Napoli 6195)
db.players.aggregate([
  { $match: { "profile.club_id": 6195 } },
  { $sort: { "profile.peak_valuation_eur": -1 } },
  { $limit: 5 },
  {
    $project: {
      _id: 1,
      full_name: 1,
      peak: "$profile.peak_valuation_eur",
      position: "$profile.position",
      club_name: "$profile.club_name"
    }
  }
]);
