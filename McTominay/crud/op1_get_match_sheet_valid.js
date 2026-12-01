// OP1: Consultazione tabellino completo partita (metadati + tutti gli eventi + giocatori)
const targetGameId = 1026846; // Esempio: sostituire con un game_id presente nel DB

// 1. Partita + tutti gli eventi ordinati per minuto (ASC)
const matchDoc = db.Matches.aggregate([
  { $match: { game_id: targetGameId } },
  {
    $project: {
      _id: 0,
      game_id: 1,
      competition_id: 1,
      season: 1,
      round: 1,
      date: 1,
      stadium: 1,
      attendance: 1,
      referee: 1,
      home_club: 1,
      away_club: 1,
      events: {
        $sortArray: {
          input: { $ifNull: ["$events", []] },
          sortBy: { minute: 1 }
        }
      }
    }
  }
]).toArray()[0];

// 2. Tabellino giocatori / statistiche individuali legate al game_id
const playersStats = db.Player_Stats.find(
  { game_id: targetGameId },
  { _id: 0 }
).sort({ club_id: 1, minutes_played: -1, player_id: 1 }).toArray();

printjson({
  match: matchDoc,
  players_count: playersStats.length,
  players: playersStats
});