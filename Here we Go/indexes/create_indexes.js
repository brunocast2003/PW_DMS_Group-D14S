// Indici Here we Go – players & clubs

// OP2 – peak valuation per club (ESR: Equality + Sort)
db.players.createIndex(
  { "profile.club_id": 1, "profile.peak_valuation_eur": -1 },
  { name: "idx_club_peak_val" }
);

// OP5 – club per campionato ordinati per nome
db.clubs.createIndex(
  { competition_id: 1, name: 1 },
  { name: "idx_competition_name" }
);

// Top player per ruolo
db.players.createIndex(
  { "profile.position": 1, "profile.peak_valuation_eur": -1 },
  { name: "idx_position_peak" }
);

// Scouting per paese di nascita
db.players.createIndex(
  { "bio.country_of_birth": 1, "profile.peak_valuation_eur": -1 },
  { name: "idx_birth_country_peak" }
);

// Multikey: chi è arrivato in un club (transfers_history)
db.players.createIndex(
  { "transfers_history.to_club_id": 1, "transfers_history.date": -1 },
  { name: "idx_transfers_to_club_date" }
);

// Club per campionato ordinati per capienza stadio
db.clubs.createIndex(
  { competition_id: 1, "stadium.capacity": -1 },
  { name: "idx_competition_capacity" }
);

// Filtro età / generazioni
db.players.createIndex(
  { "bio.date_of_birth": 1 },
  { name: "idx_date_of_birth" }
);

// OP3 – densità territoriale / club vicino a un punto (GeoJSON)
// Richiede stadium.location = { type: "Point", coordinates: [lon, lat] }
db.clubs.createIndex(
  { "stadium.location": "2dsphere" },
  { name: "idx_stadium_2dsphere" }
);
