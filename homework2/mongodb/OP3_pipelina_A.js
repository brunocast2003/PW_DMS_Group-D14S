// OP3 in mongodb (javascript), ricerca i giocatori del napoli (club_id 6195) che hanno avuto la valutazione più alta in carriera
// limit a 5 giocatori, ordinati per valutazione.

// Soluzione MIGLIORE rispetto a neo4j

db.players.aggregate([
  { $match: { "profile.club_id": 6195 } },
  { $sort: { "profile.peak_valuation_eur": -1 } },
  { $limit: 5 },
  { $project: { _id: 0, full_name: 1, "profile.peak_valuation_eur": 1 } }
]);