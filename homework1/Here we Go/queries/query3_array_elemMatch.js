// query 3 - Giocatori con almeno un trasferimento al Napoli (club_id: 6195) con fee > 10.000.000
db.players.find(
  {
    transfers_history: {
      $elemMatch: {
        to_club_id: 6195,
        fee_eur: { $gt: 10000000 }
      }
    }
  },
  {
    _id: 1,
    full_name: 1,
    "profile.position": 1,
    "profile.club_name": 1,
    "transfers_history.$": 1
  }
);

/* risultato della query 

    {
    _id: 22328,
    full_name: 'Fabio Quagliarella',
    profile: {
        position: 'Attack',
        club_name: 'UC Sampdoria'
    },
    transfers_history: [
        {
        date: '2009-07-01',
        season: '09/10',
        from_club_id: 410,
        from_club_name: 'Udinese',
        to_club_id: 6195,
        to_club_name: 'Napoli',
        fee_eur: 18000000,
        valuation_at_transfer_eur: 14000000
        }
    ]
    }
    {
    _id: 15452,
    full_name: 'Raúl Albiol',
    profile: {
        position: 'Defender',
        club_name: 'Pisa Sporting Club'
    },
    transfers_history: [
        {
        date: '2013-07-21',
        season: '13/14',
        from_club_id: 418,
        from_club_name: 'Real Madrid',
        to_club_id: 6195,
        to_club_name: 'Napoli',
        fee_eur: 12000000,
        valuation_at_transfer_eur: 8000000
        }
    ]
    }la lista continua...

*/