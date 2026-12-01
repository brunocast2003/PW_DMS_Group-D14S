// OP2 – explain prima/dopo indice idx_club_peak_val
// Eseguire PRIMA di createIndex, salvare output; poi DOPO createIndex.

const q = () =>
  db.players
    .find(
      { "profile.club_id": 6195 },
      { full_name: 1, "profile.peak_valuation_eur": 1, "profile.club_name": 1 }
    )
    .sort({ "profile.peak_valuation_eur": -1 })
    .limit(1);

print("=== BEFORE/AFTER: run with .explain('executionStats') ===");
printjson(q().explain("executionStats"));
