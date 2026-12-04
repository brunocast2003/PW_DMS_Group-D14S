// Pipeline B – analisi trasferimenti: fee medie per stagione (da array embed)
db.players.aggregate([
  { $unwind: "$transfers_history" },
  { $match: { "transfers_history.fee_eur": { $gt: 0 } } },
  {
    $group: {
      _id: "$transfers_history.season",
      n_transfers: { $sum: 1 },
      avg_fee: { $avg: "$transfers_history.fee_eur" },
      max_fee: { $max: "$transfers_history.fee_eur" }
    }
  },
  { $sort: { avg_fee: -1 } },
  { $limit: 10 }
]);
