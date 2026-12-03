// OP6 – Read: calciatori in scadenza messi in ordine di valutazione
db.players.find({
  "profile.position": "Defender",
  "profile.contract_expires": { $gte: "2025-07-01", $lte: "2026-06-30" },
  "profile.club_name": { $nin: ["Retired", null] }
}).sort({ "profile.peak_valuation_eur": -1 })

/* Risultato del comando
    lista di giocatori in scadenza in odrinde di valutazione
{
  _id: 26485,
  full_name: 'Jérôme Boateng',
  bio: {
    first_name: 'Jérôme',
    last_name: 'Boateng',
    date_of_birth: '1988-09-03',
    city_of_birth: 'Berlin',
    country_of_birth: 'Germany',
    birth_city_coords: {
      lat: 52.517669999,
      lon: 13.405537999
    },
    citizenship: 'Germany',
    height_in_cm: 192,
    foot: 'right'
  },
  profile: {
    position: 'Defender',
    sub_position: 'Centre-Back',
    club_id: 380,
    club_name: 'US Salernitana 1919',
    contract_expires: '2026-06-30',
    peak_valuation_eur: 45000000
  },
  market_valuations: [
    {
      date: '2006-02-13',
      value_eur: 100000,
      club_id: 45
    },
    {
      date: '2007-01-01',
      value_eur: 175000,
      club_id: 44
    },
    {
      date: '2007-06-21',
      value_eur: 750000,
      club_id: 44
    },
    {
      date: '2007-11-08',
      value_eur: 1750000,
      club_id: 41
    },
    {
      date: '2008-01-01',
      value_eur: 3000000,
      club_id: 41
    },
    {
      date: '2008-06-04',
      value_eur: 3500000,
      club_id: 41
    },
    {
      date: '2008-06-17',
      value_eur: 4500000,
      club_id: 41
    },
    {
      date: '2009-01-21',
      value_eur: 4000000,
      club_id: 41
    },
    {
      date: '2009-07-10',
      value_eur: 5500000,
      club_id: 41
    },
    {
      date: '2009-09-01',
      value_eur: 6500000,
      club_id: 41
    },
    {
      date: '2009-10-07',
      value_eur: 9250000,
      club_id: 41
    },
    {
      date: '2010-01-17',
      value_eur: 11000000,
      club_id: 41
    },
    {
      date: '2010-05-08',
      value_eur: 15000000,
      club_id: 41
    },
    {
      date: '2011-02-01',
      value_eur: 15000000,
      club_id: 281
    },
    {
      date: '2011-07-29',
      value_eur: 13500000,
      club_id: 27
    },
    {
      date: '2012-01-23',
      value_eur: 13500000,
      club_id: 27
    },
    {
      date: '2012-06-29',
      value_eur: 15000000,
      club_id: 27
    },
    {
      date: '2013-01-13',
      value_eur: 18000000,
      club_id: 27
    },
    {
      date: '2013-06-30',
      value_eur: 20000000,
      club_id: 27
    },
    {
      date: '2014-02-12',
      value_eur: 28000000,
      club_id: 27
    },
    {
      date: '2014-07-10',
      value_eur: 28000000,
      club_id: 27
    },
    {
      date: '2014-11-03',
      value_eur: 35000000,
      club_id: 27
    },
    {
      date: '2015-02-04',
      value_eur: 40000000,
      club_id: 27
    },
    {
      date: '2015-07-01',
      value_eur: 40000000,
      club_id: 27
    },
    {
      date: '2016-02-15',
      value_eur: 40000000,
      club_id: 27
    },
    {
      date: '2016-06-01',
      value_eur: 40000000,
      club_id: 27
    },
    {
      date: '2016-07-22',
      value_eur: 45000000,
      club_id: 27
    },
    {
      date: '2017-02-07',
      value_eur: 40000000,
      club_id: 27
    },
    {
      date: '2017-06-19',
      value_eur: 38000000,
      club_id: 27
    },
    {
      date: '2017-12-28',
      value_eur: 35000000,
      club_id: 27
    },
    {
      date: '2018-04-04',
      value_eur: 45000000,
      club_id: 27
    },
    {
      date: '2018-06-05',
      value_eur: 45000000,
      club_id: 27
    },
    {
      date: '2018-10-22',
      value_eur: 40000000,
      club_id: 27
    }, la lista continua con le altre info del giocatore e poi con altri giocatori
*/