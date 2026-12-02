// Create – inserimento nuovo giocatore
db.players.insertOne({
  _id: 900001,
  full_name: "Test Player",
  bio: {
    first_name: "Test",
    last_name: "Player",
    date_of_birth: "2001-01-01",
    city_of_birth: "Napoli",
    country_of_birth: "Italy",
    birth_city_coords: { lat: 40.84, lon: 14.25 },
    citizenship: "Italy",
    height_in_cm: 180,
    foot: "right"
  },
  profile: {
    position: "Midfield",
    sub_position: "Central Midfield",
    club_id: 6195,
    club_name: "SSC Napoli",
    contract_expires: "2028-06-30",
    peak_valuation_eur: 1000000
  },
  market_valuations: [],
  transfers_history: []
});

/* Risultato del comando

  {
    acknowledged: true,
    insertedId: 900001
  }

*/