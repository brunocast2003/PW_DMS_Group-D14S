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

/* risultato della pipeline

  {
  "_id": 88755,
  "full_name": "Kevin De Bruyne",
  "peak": 150000000,
  "position": "Midfield",
  "club_name": "SSC Napoli"
}
{
  "_id": 96341,
  "full_name": "Romelu Lukaku",
  "peak": 100000000,
  "position": "Attack",
  "club_name": "SSC Napoli"
}
  {
  "_id": 133964,
  "full_name": "Lorenzo Insigne",
  "peak": 75000000,
  "position": "Attack",
  "club_name": "SSC Napoli"
}
  {
  "_id": 610442,
  "full_name": "Rasmus Højlund",
  "peak": 65000000,
  "position": "Attack",
  "club_name": "SSC Napoli"
}
  {
  "_id": 386446,
  "full_name": "Alessandro Buongiorno",
  "peak": 50000000,
  "position": "Defender",
  "club_name": "SSC Napoli"
}

*/
