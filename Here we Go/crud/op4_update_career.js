// OP4 – Update: aggiornamento carriera (club + nuovo transfer + nuova valuation)
db.players.updateOne(
  { _id: 315969 },
  {
    $set: {
      "profile.club_id": 6195,
      "profile.club_name": "SSC Napoli"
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
  }
);
