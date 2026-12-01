// OP4 (Non valida): Tentativo di portare home_club.goals sotto lo zero (viola minimum: 0)
const targetGameId = 1026846;

try {
  // Imposta temporaneamente goals a 0 e poi prova a decrementare di -1
  db.Matches.updateOne({ game_id: targetGameId }, { $set: { "home_club.goals": Int32(0) } });

  const res = db.Matches.updateOne(
    { game_id: targetGameId },
    { $inc: { "home_club.goals": Int32(-1) } }
  );
  printjson({ status: "UNEXPECTED_PASS", res });
} catch (err) {
  printjson({
    status: "EXPECTED_FAIL_SCHEMA_VALIDATION",
    errorName: err.name,
    errorCode: err.code,
    errorMessage: err.message
  });
} finally {
  // Ripristina il valore originale (es. 2 per Uruguay su 1026846)
  db.Matches.updateOne({ game_id: targetGameId }, { $set: { "home_club.goals": Int32(2) } });
}