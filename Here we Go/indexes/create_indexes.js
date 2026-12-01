// Indici per OP2 e OP5 (e supporto OP4 filter su club)
// OP1 usa _id (già indicizzato di default)

db.players.createIndex(
  { "profile.club_id": 1, "profile.peak_valuation_eur": -1 },
  { name: "idx_club_peak_val" }
);

db.clubs.createIndex(
  { competition_id: 1, name: 1 },
  { name: "idx_competition_name" }
);

// opzionale geo (OP3) – 2dsphere su stadium
db.clubs.createIndex(
  { "stadium.loc": "2dsphere" },
  { name: "idx_stadium_geo", sparse: true }
);
