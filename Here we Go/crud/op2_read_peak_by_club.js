// OP2 – Read: giocatore con la valutazione attuale più alta di un club
db.players.aggregate([
  { $match: { "profile.club_id": 6195, "market_valuations.0": { $exists: true } } }, // club id del Napoli
  { $addFields: { current_valuation_eur: { $last: "$market_valuations.value_eur" } } },
  { $sort: { current_valuation_eur: -1 } },
  { $limit: 1 },
  { $project: { full_name: 1, "profile.club_name": 1, current_valuation_eur: 1 } }
]);

/* Risultato del comando 
    giocatore di una squadra (napoli) che ha la valutazione attuale più alta

  {
  _id: 610442,
  full_name: 'Rasmus Højlund',
  profile: {
    club_name: 'SSC Napoli'
  },
  current_valuation_eur: 60000000
}

*/