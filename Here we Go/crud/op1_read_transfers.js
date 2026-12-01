// OP1 – Read: trasferimenti di un giocatore
db.players.find(
  { _id: 315969 },
  { full_name: 1, transfers_history: 1 }
);
