
// operazione per unire le coordinate che erano divise in una singola proprietà di tipo point
// direttamente dalla mongoshell e rimuove il vecchio oggetto
db.players.updateMany(
  {
    "bio.birth_city_coords.lat": { $ne: null },
    "bio.birth_city_coords.lon": { $ne: null }
  },
  [
    {
      $set: {
        "bio.birth_city_location": {
          type: "Point",
          coordinates: [
            { $toDouble: "$bio.birth_city_coords.lon" },
            { $toDouble: "$bio.birth_city_coords.lat" }
          ]
        }
      }
    },
    {
      $unset: "bio.birth_city_coords"
    }
  ]
)

// Allinea i giocatori senza coordinate di nascita
db.players.updateMany(
  { "bio.birth_city_location": { $exists: false } },
  {
    $set: { "bio.birth_city_location": null },
    $unset: { "bio.birth_city_coords": "" }
  }
)