// OP2 – Read: giocatore con peak valuation più alta di un club
db.players.find(
  { "profile.club_id": 6195 }, // club id del napoli
  { full_name: 1, "profile.peak_valuation_eur": 1, "profile.club_name": 1 }
).sort({ "profile.peak_valuation_eur": -1 }).limit(1);

/* Risultato del comando 
    giocatore di una squadra (napoli) che ha avuto la valutazione più alta in carriera

  {
    _id: 88755,
    full_name: 'Kevin De Bruyne',
    profile: {
      club_name: 'SSC Napoli',
      peak_valuation_eur: 150000000
    }
  }

*/