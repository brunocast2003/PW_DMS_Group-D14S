// operazione per corregere il first name di alcuni giocatori che non sono dichisarati, non accettato dal validatore

db.players.updateMany(
  { "bio.first_name": "" },
  { $set: { "bio.first_name": null } },
  { bypassDocumentValidation: true }
)