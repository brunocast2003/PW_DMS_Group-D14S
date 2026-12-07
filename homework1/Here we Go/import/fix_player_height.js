// operazione per corregere l'altezza di alcuni giocatori non completa (es. '14' invece di '140') , non accettato dal validatore

// 1. Moltiplica per 10 i valori troncati tra 14 e 23 (es. 18 -> 180)
db.players.updateMany(
  { "bio.height_in_cm": { $gte: 14, $lte: 23 } },
  [
    {
      $set: {
        "bio.height_in_cm": { $multiply: ["$bio.height_in_cm", 10] }
      }
    }
  ],
  { bypassDocumentValidation: true }
)

// 2. Imposta a null eventuali altri valori ancora fuori dal range 140-230
db.players.updateMany(
  {
    "bio.height_in_cm": { $ne: null },
    $or: [
      { "bio.height_in_cm": { $lt: 140 } },
      { "bio.height_in_cm": { $gt: 230 } }
    ]
  },
  { $set: { "bio.height_in_cm": null } },
  { bypassDocumentValidation: true }
)