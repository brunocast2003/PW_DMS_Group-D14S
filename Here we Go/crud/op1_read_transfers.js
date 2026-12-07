// OP1 – Read: trasferimenti di un giocatore
db.players.find(
  { full_name: "Scott Mctominay"} // non presente nel sample , usare 'Casemiro'
);

/* Risultato del comando
    lista trasferimenti di un giocatore

  {
    _id: 315969,
    full_name: 'Scott McTominay',
    transfers_history: [
      {
        date: '2013-07-01',
        season: '13/14',
        from_club_id: 50672,
        from_club_name: 'Man Utd Youth',
        to_club_id: 5242,
        to_club_name: 'Man Utd U18',
        fee_eur: 0,
        valuation_at_transfer_eur: 0
      },
      {
        date: '2015-07-01',
        season: '15/16',
        from_club_id: 5242,
        from_club_name: 'Man Utd U18',
        to_club_id: 9251,
        to_club_name: 'Man Utd U21',
        fee_eur: 0,
        valuation_at_transfer_eur: 0
      },
      {
        date: '2017-07-01',
        season: '17/18',
        from_club_id: 9251,
        from_club_name: 'Man Utd U23',
        to_club_id: 985,
        to_club_name: 'Man Utd',
        fee_eur: 0,
        valuation_at_transfer_eur: 0
      },
      {
        date: '2024-08-30',
        season: '24/25',
        from_club_id: 985,
        from_club_name: 'Man Utd',
        to_club_id: 6195,
        to_club_name: 'Napoli',
        fee_eur: 30500000,
        valuation_at_transfer_eur: 32000000
      }
    ]
  }

*/
