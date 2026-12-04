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

/* risultato della pipeline

  [{
  "_id": "25/26",
  "n_transfers": 2741,
  "avg_fee": 4532620.64939803,
  "max_fee": 145000000
},
{
  "_id": "19/20",
  "n_transfers": 1975,
  "avg_fee": 4481578.001518987,
  "max_fee": 127200000
},
{
  "_id": "23/24",
  "n_transfers": 2479,
  "avg_fee": 4290532.230738201,
  "max_fee": 127000000
},
{
  "_id": "17/18",
  "n_transfers": 1743,
  "avg_fee": 4172277.223178428,
  "max_fee": 222000000
},
{
  "_id": "18/19",
  "n_transfers": 1867,
  "avg_fee": 4002304.927155865,
  "max_fee": 180000000
},
{
  "_id": "24/25",
  "n_transfers": 2695,
  "avg_fee": 3923473.358070501,
  "max_fee": 80000000
},
{
  "_id": "16/17",
  "n_transfers": 1527,
  "avg_fee": 3871960.05108055,
  "max_fee": 105000000
},
{
  "_id": "26/27",
  "n_transfers": 400,
  "avg_fee": 3861599.25,
  "max_fee": 80000000
},
{
  "_id": "22/23",
  "n_transfers": 2127,
  "avg_fee": 3857973.0141043724,
  "max_fee": 121000000
},
{
  "_id": "01/02",
  "n_transfers": 138,
  "avg_fee": 3849576.811594203,
  "max_fee": 52880000
}]

*/