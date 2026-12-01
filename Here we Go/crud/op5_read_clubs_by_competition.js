// OP5 – Read: lista club di un campionato con info
db.clubs.find(
  { competition_id: "IT1" },
  { name: 1, competition_id: 1, stadium: 1, squad_stats: 1 }
).sort({ name: 1 });
