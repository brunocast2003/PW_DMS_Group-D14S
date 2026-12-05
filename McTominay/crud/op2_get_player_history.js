// OP2 (Valida): Campione casuale di N partite nella carriera di Dries Mertens (player_id: 56416)
const mertensPlayerId = 56416;
const sampleSize = 5; // Numero di partite casuali da estrarre (per non appesantire l'output)

const matchStage = { player_id: mertensPlayerId };

// Estrae un campione casuale delle partite del calciatore
const sampledAppearances = db.Player_Stats.aggregate([
  { $match: matchStage },
  { $sample: { size: sampleSize } },
  { $project: { _id: 0 } }
]).toArray();

// Riepilogo statistico sul campione casuale estratto
const sampleSummary = sampledAppearances.reduce(
  (acc, row) => {
    acc.sampled_matches += 1;
    acc.total_minutes += row.minutes_played || 0;
    acc.total_goals += row.goals || 0;
    acc.total_assists += row.assists || 0;
    acc.total_yellow_cards += row.yellow_cards || 0;
    acc.total_red_cards += row.red_cards || 0;
    return acc;
  },
  {
    player_id: mertensPlayerId,
    player_name: "Dries Mertens",
    sampled_matches: 0,
    total_minutes: 0,
    total_goals: 0,
    total_assists: 0,
    total_yellow_cards: 0,
    total_red_cards: 0
  }
);

printjson({
  status: sampledAppearances.length > 0 ? "PASS" : "EMPTY_SAMPLE",
  sampleSummary,
  sampledAppearances
});