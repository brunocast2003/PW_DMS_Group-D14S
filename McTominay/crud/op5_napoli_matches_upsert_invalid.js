// OP5 (Non valida): Upsert di una partita del Napoli che viola il $jsonSchema di Matches
// Violazioni inserite ad arte:
// 1) season = "2022" (stringa invece di bsonType: 'int')
// 2) date = "2023-03-01" (stringa invece di bsonType: 'date')
// 3) away_club.goals = Int32(-3) (viola minimum: 0)

const invalidNapoliMatch = {
  game_id: Int32(9900099),
  competition_id: "IT1",
  season: "2022",
  date: "2023-03-01",
  home_club: {
    club_id: Int32(6195),
    name: "SSC Napoli",
    goals: Int32(2)
  },
  away_club: {
    club_id: Int32(800),
    name: "Atalanta BC",
    goals: Int32(-3)
  },
  events: []
};

try {
  const res = db.Matches.updateOne(
    { game_id: invalidNapoliMatch.game_id },
    { $set: invalidNapoliMatch },
    { upsert: true }
  );
  printjson({ status: "UNEXPECTED_PASS", res });
} catch (err) {
  printjson({
    status: "EXPECTED_FAIL_SCHEMA_VALIDATION",
    errorName: err.name,
    errorCode: err.code,
    errorMessage: err.message
  });
}