// Pipeline C - Arricchisce il profilo dei top player (peak valuation >= 30M) con i dati del club attuale
db.players.aggregate([
  // Filtra i calciatori di interesse prima del join per ridurre i lookup
  {
    $match: {
      "profile.peak_valuation_eur": { $gte: 30000000 },
      "profile.club_id": { $ne: null }
    }
  },
  // Join con la collezione clubs tramite profile.club_id -> clubs._id
  {
    $lookup: {
      from: "clubs",
      localField: "profile.club_id",
      foreignField: "_id",
      as: "club_details"
    }
  },
  // Proietta i dati del giocatore e estrae il primo elemento dell'array club_details
  {
    $project: {
      _id: 1,
      full_name: 1,
      "profile.position": 1,
      "profile.peak_valuation_eur": 1,
      club: {
        $let: {
          vars: { c: { $arrayElemAt: ["$club_details", 0] } },
          in: {
            name: "$$c.name",
            competition_id: "$$c.competition_id",
            stadium_name: "$$c.stadium.name",
            stadium_capacity: "$$c.stadium.capacity"
          }
        }
      }
    }
  }
]);