// OP3 (Valida): Calendario e risultati di una competizione/stagione o club
const competitionId = "IT1"; // Es. "IT1" (Serie A), oppure null per non filtrare su competition_id
const season = Int32(2022);  // Es. Int32(2022) (int per rispettare il $jsonSchema), oppure null
const clubId = Int32(6195);  // Es. Int32(6195) per filtrare casa/trasferta, oppure null
const maxResults = 15;       // Limite di risultati restituiti

const filter = {};
if (competitionId) filter.competition_id = competitionId;
if (season !== null && season !== undefined) filter.season = season;
if (clubId !== null && clubId !== undefined) {
  filter.$or = [
    { "home_club.club_id": clubId },
    { "away_club.club_id": clubId }
  ];
}

const matches = db.Matches.find(
  filter,
  {
    _id: 0,
    game_id: 1,
    competition_id: 1,
    season: 1,
    round: 1,
    date: 1,
    home_club: 1,
    away_club: 1
  }
).sort({ date: -1, game_id: -1 }).limit(maxResults).toArray();

printjson({
  status: "PASS",
  filterUsed: filter,
  returnedCount: matches.length,
  matches
});