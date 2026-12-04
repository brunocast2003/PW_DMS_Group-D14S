// OP2 – Top peak valuation per club
db.players.aggregate([
  { $match: { "profile.club_id": 6195 } },
  { $sort: { "profile.peak_valuation_eur": -1 } },
  { $limit: 5 },
  { $project: { full_name: 1, peak: "$profile.peak_valuation_eur", position: "$profile.position", club_name: "$profile.club_name" } }
]);
