// OP5 – Read: lista club di un campionato con info
db.clubs.find(
  { competition_id: "IT1" },
  { name: 1, competition_id: 1, stadium: 1, squad_stats: 1 }
).sort({ name: 1 });

/* Risultato del comando - lista delle squadre che sono passate in serie A
  {
    _id: 5,
    name: 'AC Milan',
    competition_id: 'IT1',
    squad_stats: {
      squad_size: 32,
      average_age: 25.4,
      foreigners_number: 22,
      foreigners_percentage: 68.8,
      national_team_players: 21
    },
    stadium: {
      name: 'Giuseppe Meazza',
      capacity: 75923,
      lat: 45.478068,
      lon: 9.123985
    }
  }
  {
    _id: 2919,
    name: 'AC Monza',
    competition_id: 'IT1',
    squad_stats: {
      squad_size: 29,
      average_age: 26.5,
      foreigners_number: 12,
      foreigners_percentage: 41.4,
      national_team_players: 2
    },
    stadium: {
      name: 'Brianteo',
      capacity: 17102,
      lat: 45.5831,
      lon: 9.3081
    }
  }
  { la lista continua...}

*/