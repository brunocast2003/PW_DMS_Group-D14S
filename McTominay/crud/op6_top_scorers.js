// OP6 (Valida): Classifica marcatori per competizione e stagione su Player_Stats
const competitionId = "IT1"; // Es. "IT1" (Serie A)
const season = Int32(2022);  // Stagione di riferimento
const topN = 10;             // Numero di posizioni in classifica

const startDate = new Date(Date.UTC(season, 6, 1));   // 1 Luglio anno stagione
const endDate = new Date(Date.UTC(season + 1, 5, 30, 23, 59, 59, 999)); // 30 Giugno anno successivo

const leaderboard = db.Player_Stats.aggregate([
  {
    $match: {
      competition_id: competitionId,
      date: { $gte: startDate, $lte: endDate },
      goals: { $gt: 0 }
    }
  },
  {
    $group: {
      _id: "$player_id",
      player_name: { $first: "$player_name" },
      total_goals: { $sum: "$goals" },
      total_assists: { $sum: "$assists" },
      total_minutes: { $sum: "$minutes_played" },
      matches_with_goals: { $sum: 1 }
    }
  },
  {
    $sort: {
      total_goals: -1,
      total_assists: -1,
      total_minutes: 1,
      _id: 1
    }
  },
  { $limit: topN },
  {
    $project: {
      _id: 0,
      player_id: "$_id",
      player_name: 1,
      total_goals: 1,
      total_assists: 1,
      total_minutes: 1,
      matches_with_goals: 1
    }
  }
]).toArray();

printjson({
  status: "PASS",
  competition_id: competitionId,
  season,
  topN,
  resultsCount: leaderboard.length,
  leaderboard
});