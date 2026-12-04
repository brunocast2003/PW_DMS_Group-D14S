db.players.find(
  { "profile.sub_position": "Centre-Back", "bio.date_of_birth": { $gte: "2002-01-01" } },
  { full_name: 1, "bio.date_of_birth": 1, "bio.citizenship": 1, "profile.club_name": 1, "profile.peak_valuation_eur": 1 }
).sort({ "profile.peak_valuation_eur": -1 });
