// Script mongosh per estrarre ed esportare un campione casuale di 1.000 documenti
// per ciascuna collezione (Matches e Player_Stats) tramite $sample: { size: 1000 },
// salvando direttamente su file JSON senza creare collezioni temporanee nel database.
// Eseguibile con: mongosh McTomminay sample/export_samples.js

const fs = require("fs");
const path = require("path");

const outDir = path.resolve(__dirname);

print("=== Estrazione 1.000 documenti casuali da Matches ($sample: { size: 1000 }) ===");
const matchesSample = db.Matches.aggregate([
  { $sample: { size: 1000 } }
]).toArray();

const matchesOutPath = path.join(outDir, "matches_sample.json");
fs.writeFileSync(matchesOutPath, EJSON.stringify(matchesSample, null, 2), "utf8");
print(`Salvati ${matchesSample.length} documenti in ${matchesOutPath}`);

print("=== Estrazione 1.000 documenti casuali da Player_Stats ($sample: { size: 1000 }) ===");
const playerStatsSample = db.Player_Stats.aggregate([
  { $sample: { size: 1000 } }
]).toArray();

const playerStatsOutPath = path.join(outDir, "player_stats_sample.json");
fs.writeFileSync(playerStatsOutPath, EJSON.stringify(playerStatsSample, null, 2), "utf8");
print(`Salvati ${playerStatsSample.length} documenti in ${playerStatsOutPath}`);
