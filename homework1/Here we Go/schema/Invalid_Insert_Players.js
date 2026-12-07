db.players.insertOne({
  _id: 9999,
  full_name: "Mario Rossi",
  bio: {
    first_name: "Mario",
    last_name: "Rossi",
    date_of_birth: "2000-05-10",
    citizenship: "Italy",
    height_in_cm: 1,
    foot: "ambidestro"
  },
  profile: {
    position: "Attack",
    club_id: 100,
    club_name: "FC Test"
  },
  transfers_history: [
    {
      date: "2022-07-01",
      season: "22/23",
      from_club_id: 50,
      to_club_id: 100,
      fee_eur: -50000
    }
  ]
});