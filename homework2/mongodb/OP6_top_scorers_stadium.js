// OP6 in mongodb (javascript), ricerca i giocatori del napoli (club_id 6195) che hanno segnato di più nello stadio casalingo

db.clubs.aggregate([
  { $match: { _id: 6195 } },
  { $lookup: {
      from: "matches",
      localField: "stadium.name",
      foreignField: "stadium",
      as: "home_matches"
  }},
  { $unwind: "$home_matches" },
  { $lookup: {
      from: "player_stats",
      let: { gid: "$home_matches.game_id" },
      pipeline: [
        { $match: {
            $expr: { $eq: ["$game_id", "$$gid"] },
            club_id: 6195,
            goals: { $gt: 0 }
        }},
        { $project: { _id: 0, player_id: 1, player_name: 1, goals: 1 } }
      ],
      as: "stats"
  }},
  { $unwind: "$stats" },
  { $group: {
      _id: "$stats.player_id",
      marcatore: { $first: "$stats.player_name" },
      stadio: { $first: "$stadium.name" },
      gol_totali: { $sum: "$stats.goals" }
  }},
  { $sort: { gol_totali: -1 } },
  { $limit: 10 },
  { $project: { _id: 0, marcatore: 1, stadio: 1, gol_totali: 1 } }
]);