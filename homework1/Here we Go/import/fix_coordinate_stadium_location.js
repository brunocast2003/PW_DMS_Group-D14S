// operazione per unire le coordinate che erano divise in una singola proprietà di tipo point
// direttamente dalla mongoshell

db.clubs.updateMany(
  { "stadium.lat": { $ne: null }, "stadium.lon": { $ne: null } },
  [
    {
      $set: {
        "stadium.location": {
          type: "Point",
          coordinates: [
            { $toDouble: "$stadium.lon" },
            { $toDouble: "$stadium.lat" }
          ]
        }
      }
    },
    {
      $unset: ["stadium.lat", "stadium.lon"]
    }
  ]
)