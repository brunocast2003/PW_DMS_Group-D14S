// Indici Here we Go – players & clubs

// OP1: Ricerca rapida giocatore per nome completo
db.players.createIndex(
  { "full_name": 1 },
  { name: "idx_full_name" }
);

// OP2: Top player per peak valuation di un club
db.players.createIndex(
  { "profile.club_id": 1, "profile.peak_valuation_eur": -1 },
  { name: "idx_club_peak_val" }
);

// OP6: Scouting parametri zero per ruolo, ordinati per peak valuation
db.players.createIndex(
  {
    "profile.position": 1,
    "profile.peak_valuation_eur": -1,
    "profile.contract_expires": 1
  },
  { name: "idx_position_peak_contract" }
);

// OP7: ricarca giovani talenti
db.players.createIndex(
  {
    "profile.sub_position": 1,
    "profile.peak_valuation_eur": -1,
    "bio.date_of_birth": 1
  },
  {
    name: "idx_position_peak_birth"
  }
);

// Analisi geografica su città di nascita
db.players.createIndex(
  { "bio.birth_city_location": "2dsphere" },
  {
    name: "idx_birth_city_location",
    partialFilterExpression: { "bio.birth_city_location": { $exists: true } }
  }
);

// OP5: Lista squadre di un campionato ordinate alfabeticamente 
db.clubs.createIndex(
  { "competition_id": 1, "name": 1 },
  { name: "idx_competition_name" }
);

// OP3: Analisi geografica e densità stadi nel raggio di N km
db.clubs.createIndex(
  { "stadium.location": "2dsphere" },
  {
    name: "idx_stadium_location",
    partialFilterExpression: { "stadium.location": { $exists: true } }
  }
);




