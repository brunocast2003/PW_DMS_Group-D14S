// operazione per correggere la proprietà foot di alcuni giocatori che è 'Unknown', non accettata dall'enum del validatore

db.players.updateMany(
  { "bio.foot": "Unknown" },
  { $set: { "bio.foot": null } },
  { bypassDocumentValidation: true }
)