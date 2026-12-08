db.clubs.insertOne({
  _id: 999999,
  name: "Fake FC",
  competition_id: "seriea",
  current_coach: "Unknown",
  market_value_eur: 1000000,
  net_transfer_record: "+€0",
  squad_stats: {
    squad_size: 25,
    average_age: 26.0,
    foreigners_number: 10,
    foreigners_percentage: 150,
    national_team_players: 2
  },
  stadium: {
    name: "Stadio Inventato",
    capacity: 20000,
    location: {
      type: "Point",
      coordinates: [12.5, 999] // latitudine 999 > maximum: 90
    }
  }
});
