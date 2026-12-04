// OP7 – Read: Giocatori giovani in una certa posizione nati dopo una certa data, ordinati per valore

db.players.find(
  {
    "profile.sub_position": "Centre-Back",
    "bio.date_of_birth": { $gte: "2002-01-01" }
  },
  { //proiezione per non farci dare in output tutti i dati del giocatore
    full_name: 1,
    "bio.date_of_birth": 1,
    "bio.citizenship": 1,
    "profile.club_name": 1,
    "profile.peak_valuation_eur": 1
  }
)
.sort({ "profile.peak_valuation_eur": -1 });

/* Risultato del comando
    lista di giocatori

  {
    _id: 962110,
    full_name: 'Pau Cubarsí',
    bio: {
      date_of_birth: '2007-01-22',
      citizenship: 'Spain'
    },
    profile: {
      club_name: 'FC Barcelona',
      peak_valuation_eur: 80000000
    }
  }
  {
    _id: 475959,
    full_name: 'Josko Gvardiol',
    bio: {
      date_of_birth: '2002-01-23',
      citizenship: 'Croatia'
    },
    profile: {
      club_name: 'Manchester City',
      peak_valuation_eur: 80000000
    }
  } .... continua

*/