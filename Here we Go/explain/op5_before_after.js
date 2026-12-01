// OP5 – explain prima/dopo indice idx_competition_name

const q = () =>
  db.clubs
    .find(
      { competition_id: "IT1" },
      { name: 1, competition_id: 1, stadium: 1, squad_stats: 1 }
    )
    .sort({ name: 1 });

print("=== BEFORE/AFTER: run with .explain('executionStats') ===");
printjson(q().explain("executionStats"));
