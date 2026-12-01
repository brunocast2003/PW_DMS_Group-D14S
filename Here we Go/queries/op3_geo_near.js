// OP3 – club entro 300km da Napoli (Maradona)
db.clubs.find(
  {
    "stadium.location": {
      $near: {
        $geometry: { type: "Point", coordinates: [14.1929693, 40.8279652] },
        $maxDistance: 300000
      }
    }
  },
  { name: 1, competition_id: 1, stadium: 1 }
);
