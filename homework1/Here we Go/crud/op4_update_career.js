// OP4 – Update: aggiornamento carriera (club + nuovo transfer + nuova valuation)
db.players.updateOne(
  { _id: 900001 },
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


/* Risultato del comando

  {
    acknowledged: true,
    insertedId: null,
    matchedCount: 1,
    modifiedCount: 1,
    upsertedCount: 0
  }

  // giocatore test dopo l'update
      aggiunto un trasferimento nella transfer history ed aggiunta una valutazione

  {
  "_id": 900001,
  "full_name": "Test Player",
  "bio": {
    "first_name": "Test",
    "last_name": "Player",
    "date_of_birth": "2001-01-01",
    "city_of_birth": "Napoli",
    "country_of_birth": "Italy",
    "birth_city_coords": {
      "lat": 40.84,
      "lon": 14.25
    },
    "citizenship": "Italy",
    "height_in_cm": 180,
    "foot": "right"
  },
  "profile": {
    "position": "Midfield",
    "sub_position": "Central Midfield",
    "club_id": 6195,
    "club_name": "SSC Napoli",
    "contract_expires": "2028-06-30",
    "peak_valuation_eur": 1000000
  },
  "market_valuations": [
    {
      "date": "2025-06-17",
      "value_eur": 50000000,
      "club_id": 6195
    }
  ],
  "transfers_history": [
    {
      "date": "2024-08-30",
      "season": "24/25",
      "from_club_id": 985,
      "from_club_name": "Man Utd",
      "to_club_id": 6195,
      "to_club_name": "Napoli",
      "fee_eur": 30500000,
      "valuation_at_transfer_eur": 32000000
    }
  ]
}

*/
