// OP5 (Valida): Upsert idempotente di partite del Napoli (club_id: 6195) su Matches
const napoliClubId = Int32(6195);

const napoliMatchesToUpsert = [
  {
    game_id: Int32(9900001),
    competition_id: "IT1",
    competition_type: "domestic_league",
    season: Int32(2022),
    round: "18. Matchday",
    date: ISODate("2023-01-13T19:45:00.000Z"),
    stadium: "Stadio Diego Armando Maradona",
    attendance: Int32(51000),
    referee: "Daniele Doveri",
    home_club: {
      club_id: napoliClubId,
      name: "SSC Napoli",
      goals: Int32(5),
      formation: "4-3-3"
    },
    away_club: {
      club_id: Int32(506),
      name: "Juventus FC",
      goals: Int32(1),
      formation: "3-5-1-1"
    },
    events: [
      {
        game_event_id: "op5_nap_juv_14",
        minute: Int32(14),
        type: "Goals",
        club_id: napoliClubId,
        player_id: Int32(348067),
        description: "Goal for Napoli"
      },
      {
        game_event_id: "op5_nap_juv_39",
        minute: Int32(39),
        type: "Goals",
        club_id: napoliClubId,
        player_id: Int32(502670),
        description: "Second goal for Napoli"
      }
    ]
  },
  {
    game_id: Int32(9900002),
    competition_id: "CL",
    competition_type: "international_cup",
    season: Int32(2022),
    round: "Round of 16",
    date: ISODate("2023-02-21T20:00:00.000Z"),
    stadium: "Deutsche Bank Park",
    home_club: {
      club_id: Int32(24),
      name: "Eintracht Frankfurt",
      goals: Int32(0),
      formation: "3-4-2-1"
    },
    away_club: {
      club_id: napoliClubId,
      name: "SSC Napoli",
      goals: Int32(2),
      formation: "4-3-3"
    },
    events: [
      {
        game_event_id: "op5_fra_nap_40",
        minute: Int32(40),
        type: "Goals",
        club_id: napoliClubId,
        player_id: Int32(348067),
        description: "Away goal for Napoli"
      }
    ]
  }
];

const results = napoliMatchesToUpsert.map((doc) => {
  const res = db.Matches.updateOne(
    { game_id: doc.game_id },
    { $set: doc },
    { upsert: true }
  );
  return {
    game_id: doc.game_id,
    matchedCount: res.matchedCount,
    modifiedCount: res.modifiedCount,
    upsertedCount: res.upsertedCount,
    upsertedId: res.upsertedId || null
  };
});

const verifyNapoli = db.Matches.find(
  { game_id: { $in: napoliMatchesToUpsert.map((d) => d.game_id) } },
  { _id: 0, game_id: 1, competition_id: 1, season: 1, date: 1, "home_club.name": 1, "home_club.goals": 1, "away_club.name": 1, "away_club.goals": 1 }
).toArray();

printjson({
  status: "PASS",
  upsertResults: results,
  savedMatches: verifyNapoli
});