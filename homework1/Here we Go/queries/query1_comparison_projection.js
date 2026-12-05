// Query 1 - Elenco giocatori con peak_valuation_eur > 50.000.000 e proiezione dei campi scout
db.players.find(
  {
    "profile.peak_valuation_eur": { $gt: 50000000 }
  },
  {
    _id: 1,
    full_name: 1,
    "bio.date_of_birth": 1,
    "bio.citizenship": 1,
    "profile.position": 1,
    "profile.sub_position": 1,
    "profile.club_name": 1,
    "profile.peak_valuation_eur": 1
  }
);

/* risultato della query 


    {
        _id: 3366,
        full_name: 'Kaká',
        bio: {
            date_of_birth: '1982-04-22',
            citizenship: 'Brazil'
        },
        profile: {
            position: 'Midfield',
            sub_position: 'Attacking Midfield',
            club_name: 'AC Milan',
            peak_valuation_eur: 70000000
        }
        }
    {
        _id: 3332,
        full_name: 'Wayne Rooney',
        bio: {
            date_of_birth: '1985-10-24',
            citizenship: 'England'
        },
        profile: {
            position: 'Attack',
            sub_position: 'Centre-Forward',
            club_name: 'Manchester United',
            peak_valuation_eur: 65000000
        }
    }
    la lista continua ...
    
*/