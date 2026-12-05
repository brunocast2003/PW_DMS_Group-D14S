// OP4 – Update: aggiornamento carriera (club + nuovo transfer + nuova valuation)
//    con l'Upsert, se l'id già esiste nel database, va a fare il set solo del nuovo club e dei dati della sezione Push
//    altrimenti esegue anche la setonInsert per i dati base del giocatore che il validatore richiede
db.players.updateOne(
  { _id: 900001 },
  {
    $set: {
      "profile.club_id": 6195,
      "profile.club_name": "SSC Napoli"
    },
    $setOnInsert: {
      full_name: "Scott McTominay",
      bio: {
        first_name: "Scott",
        last_name: "McTominay",
        date_of_birth: "1996-12-08",
        country_of_birth: "England",
        citizenship: "Scotland",
        height_in_cm: 193,
        foot: "right"
      },
      "profile.position": "Midfield",
      "profile.sub_position": "Central Midfield",
      "profile.peak_valuation_eur": 50000000
    },
    $push: {
      transfers_history: {
        date: "2024-08-30",
        season: "24/25",
        from_club_id: 985,
        from_club_name: "Man Utd",
        to_club_id: 6195,
        to_club_name: "Napoli",
        fee_eur: 30500000,
        valuation_at_transfer_eur: 32000000
      },
      market_valuations: {
        date: "2025-06-17",
        value_eur: 50000000,
        club_id: 6195
      }
    }
  },
  { upsert: true }
);