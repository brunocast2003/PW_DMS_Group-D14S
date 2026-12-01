// OP2 – Read: giocatore con peak valuation più alta di un club
db.players.find(
  { "profile.club_id": 6195 },
  { full_name: 1, "profile.peak_valuation_eur": 1, "profile.club_name": 1 }
).sort({ "profile.peak_valuation_eur": -1 }).limit(1);
