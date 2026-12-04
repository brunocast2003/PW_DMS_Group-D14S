// OP9 – Approssimazione Mongo della raccomandazione “compagni di partita → club di transfer”
// Molto più pesante che in Cypher: serve unwind stats + lookup transfers.
db.player_stats.aggregate([
  { $match: { player_id: 88755 } },
  { $group: { _id: null, games: { $addToSet: "$game_id" } } },
  {
    $lookup: {
      from: "player_stats",
      let: { games: "$games" },
      pipeline: [
        { $match: { $expr: { $and: [{ $in: ["$game_id", "$$games"] }, { $ne: ["$player_id", 88755] }] } } },
        { $group: { _id: "$player_id" } }
      ],
      as: "mates"
    }
  },
  { $unwind: "$mates" },
  {
    $lookup: {
      from: "players",
      localField: "mates._id",
      foreignField: "_id",
      as: "pdata"
    }
  },
  { $unwind: "$pdata" },
  { $unwind: "$pdata.transfers_history" },
  {
    $group: {
      _id: "$pdata.transfers_history.to_club_id",
      mates_who_joined: { $addToSet: "$pdata._id" },
      club_name: { $first: "$pdata.transfers_history.to_club_name" }
    }
  },
  { $project: { club_id: "$_id", club_name: 1, mates_who_joined: { $size: "$mates_who_joined" } } },
  { $sort: { mates_who_joined: -1 } },
  { $limit: 15 }
]);
