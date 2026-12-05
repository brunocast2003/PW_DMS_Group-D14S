// OP3 – club entro 300km da Napoli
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

/* Risultato del comando
     lista degli stadi entro 300 km da napoli
{
  _id: 12,
  name: 'Associazione Sportiva Roma',
  competition_id: 'IT1',
  stadium: {
    name: 'Olimpico di Roma',
    capacity: 70634,
    location: {
      type: 'Point',
      coordinates: [
        12.45472222,
        41.93388889
      ]
    }
  }
}
{
  _id: 398,
  name: 'Società Sportiva Lazio S.p.A.',
  competition_id: 'IT1',
  stadium: {
    name: 'Olimpico di Roma',
    capacity: 70634,
    location: {
      type: 'Point',
      coordinates: [
        12.45472222,
        41.93388889
      ]
    }
  }
}  continua sotto
  
*/