// OP1 – Trasferimenti di un giocatore (MongoDB / Here we Go)
db.players.find(
  { _id: 88755 },
  { full_name: 1, transfers_history: 1 }
);
