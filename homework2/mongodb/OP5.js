// OP3 in mongodb (javascript), Trovare i compagni che hanno giocato più partite insieme nello stesso club

db.player_stats.aggregate([
  // 1. Filtra le partite giocate dal calciatore target (es. player_id: 187587) con quel club (es. club_id: 5)
  { $match: {
      player_id: 187587,
      club_id: 5
  }},

  // 2. Self-lookup su player_stats per trovare i compagni nelle stesse partite e nello stesso club
  { $lookup: {
      from: "player_stats",
      let: { gid: "$game_id", cid: "$club_id", pid: "$player_id" },
      pipeline: [
        { $match: {
            $expr: {
              $and: [
                { $eq: ["$game_id", "$$gid"] },
                { $eq: ["$club_id", "$$cid"] },
                { $ne: ["$player_id", "$$pid"] }
              ]
            }
        }},
        { $project: { _id: 0, player_id: 1, player_name: 1 } }
      ],
      as: "compagni"
  }},

  // 3. Srotola l'array dei compagni per partita
  { $unwind: "$compagni" },

  // 4. Raggruppa per compagno e conta le partite giocate insieme
  { $group: {
      _id: "$compagni.player_id",
      compagno: { $first: "$compagni.player_name" },
      partite_insieme: { $sum: 1 }
  }},

  // 5. Ordina per partite insieme decrescente
  { $sort: { partite_insieme: -1 } },
  { $limit: 10 },
  { $project: { _id: 0, player_id: "$_id", compagno: 1, partite_insieme: 1 } }
]);