// OP7 in mongodb (javascript), ricerca la shortest path tra 2 giocatori, 
// attraversando i club in cui hanno giocato ed altri giocatori che hanno giocato nei loro stessi club

db.players.aggregate([
  // 1. Seleziona il giocatore di partenza (es. Scott McTominay)
  { $match: { full_name: "Scott McTominay" } },

  // 2. Unisce i club dei trasferimenti (TRANSFERRED_TO) e il club attuale (PLAYS_FOR)
  { $set: {
      all_club_ids: {
        $setUnion: [
          { $ifNull: ["$transfers_history.to_club_id", []] },
          { $cond: [{ $ifNull: ["$profile.club_id", false] }, ["$profile.club_id"], []] }
        ]
      }
  }},

  // 3. Esplorazione ricorsiva su players condividendo i club (maxDepth: 3 = fino a 8 archi sul grafo)
  { $graphLookup: {
      from: "players",
      startWith: "$all_club_ids",
      connectFromField: "transfers_history.to_club_id",
      connectToField: "transfers_history.to_club_id",
      as: "connessioni",
      maxDepth: 3,
      depthField: "depth",
      restrictSearchWithMatch: {
        "transfers_history.to_club_id": { $nin: [123, 515] },
        "profile.club_id": { $nin: [123, 515] }
      }
  }},

  // 4. Filtra il giocatore destinazione (es. Kevin De Bruyne)
  { $unwind: "$connessioni" },
  { $match: { "connessioni.full_name": "Kevin De Bruyne" } },

  // 5. Ordina per profondità minima (shortest path) e restituisce il risultato
  { $sort: { "connessioni.depth": 1 } },
  { $limit: 1 },
  { $project: {
      _id: 0,
      partenza: "$full_name",
      target: "$connessioni.full_name",
      salti_giocatore: { $add: ["$connessioni.depth", 1] },
      salti_grafo_equivalenti: { $multiply: [{ $add: ["$connessioni.depth", 1] }, 2] }
  }}
]);