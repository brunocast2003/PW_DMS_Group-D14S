// Pipeline C - Arricchisce il profilo dei top player (peak valuation >= 30M) con i dati del club attuale
db.players.aggregate([
  // Filtra i calciatori di interesse prima del join per ridurre i lookup
  {
    $match: {
      "profile.peak_valuation_eur": { $gte: 30000000 },
      "profile.club_id": { $ne: null }
    }
  },
  // Join con la collezione clubs tramite profile.club_id -> clubs._id
  {
    $lookup: {
      from: "clubs",
      localField: "profile.club_id",
      foreignField: "_id",
      as: "club_details"
    }
  },
  // Proietta i dati del giocatore e estrae il primo elemento dell'array club_details
  {
    $project: {
      _id: 1,
      full_name: 1,
      "profile.position": 1,
      "profile.peak_valuation_eur": 1,
      club: {
        $let: {
          vars: { c: { $arrayElemAt: ["$club_details", 0] } },
          in: {
            name: "$$c.name",
            competition_id: "$$c.competition_id",
            stadium_name: "$$c.stadium.name",
            stadium_capacity: "$$c.stadium.capacity"
          }
        }
      }
    }
  }
]);

/*

  [{
  "_id": 1168219,
  "full_name": "Said El Mala",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "1.FC Köln",
    "competition_id": "L1",
    "stadium_name": "RheinEnergieSTADION",
    "stadium_capacity": 50000
  }
},
{
  "_id": 3366,
  "full_name": "Kaká",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "AC Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 3455,
  "full_name": "Zlatan Ibrahimović",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 46000000
  },
  "club": {
    "name": "AC Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 574671,
  "full_name": "Strahinja Pavlović",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "AC Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 552955,
  "full_name": "Santiago Gimenez",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "AC Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 569598,
  "full_name": "Youssouf Fofana",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "AC Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 608172,
  "full_name": "Ardon Jashari",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "AC Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 349599,
  "full_name": "Pervis Estupiñán",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "AC Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 344381,
  "full_name": "Christopher Nkunku",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "AC Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 303254,
  "full_name": "Fikayo Tomori",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "AC Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 315779,
  "full_name": "Christian Pulisic",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "AC Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 401922,
  "full_name": "Samuel Chukwueze",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "AC Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 467992,
  "full_name": "Samuele Ricci",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "AC Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 357164,
  "full_name": "Rafael Leão",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 90000000
  },
  "club": {
    "name": "AC Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 182906,
  "full_name": "Mike Maignan",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "AC Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 202886,
  "full_name": "Ruben Loftus-Cheek",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "AC Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 130365,
  "full_name": "Alessandro Florenzi",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "AC Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 27992,
  "full_name": "Luka Modrić",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "AC Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 34572,
  "full_name": "Mario Mandzukic",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "AC Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 1187629,
  "full_name": "Max Dowman",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Arsenal FC",
    "competition_id": "GB1",
    "stadium_name": "Emirates Stadium",
    "stadium_capacity": 60704
  }
},
{
  "_id": 890721,
  "full_name": "Myles Lewis-Skelly",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Arsenal FC",
    "competition_id": "GB1",
    "stadium_name": "Emirates Stadium",
    "stadium_capacity": 60704
  }
},
{
  "_id": 659813,
  "full_name": "Piero Hincapié",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Arsenal FC",
    "competition_id": "GB1",
    "stadium_name": "Emirates Stadium",
    "stadium_capacity": 60704
  }
},
{
  "_id": 646750,
  "full_name": "Cristhian Mosquera",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Arsenal FC",
    "competition_id": "GB1",
    "stadium_name": "Emirates Stadium",
    "stadium_capacity": 60704
  }
},
{
  "_id": 655488,
  "full_name": "Gabriel Martinelli",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 85000000
  },
  "club": {
    "name": "Arsenal FC",
    "competition_id": "GB1",
    "stadium_name": "Emirates Stadium",
    "stadium_capacity": 60704
  }
},
{
  "_id": 338424,
  "full_name": "Mikel Merino",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Arsenal FC",
    "competition_id": "GB1",
    "stadium_name": "Emirates Stadium",
    "stadium_capacity": 60704
  }
},
{
  "_id": 309400,
  "full_name": "Kai Havertz",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 90000000
  },
  "club": {
    "name": "Arsenal FC",
    "competition_id": "GB1",
    "stadium_name": "Emirates Stadium",
    "stadium_capacity": 60704
  }
},
{
  "_id": 325443,
  "full_name": "Viktor Gyökeres",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 75000000
  },
  "club": {
    "name": "Arsenal FC",
    "competition_id": "GB1",
    "stadium_name": "Emirates Stadium",
    "stadium_capacity": 60704
  }
},
{
  "_id": 316264,
  "full_name": "Martin Ødegaard",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 110000000
  },
  "club": {
    "name": "Arsenal FC",
    "competition_id": "GB1",
    "stadium_name": "Emirates Stadium",
    "stadium_capacity": 60704
  }
},
{
  "_id": 262749,
  "full_name": "David Raya",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Arsenal FC",
    "competition_id": "GB1",
    "stadium_name": "Emirates Stadium",
    "stadium_capacity": 60704
  }
},
{
  "_id": 335721,
  "full_name": "Ben White",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Arsenal FC",
    "competition_id": "GB1",
    "stadium_name": "Emirates Stadium",
    "stadium_capacity": 60704
  }
},
{
  "_id": 503987,
  "full_name": "Noni Madueke",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Arsenal FC",
    "competition_id": "GB1",
    "stadium_name": "Emirates Stadium",
    "stadium_capacity": 60704
  }
},
{
  "_id": 425918,
  "full_name": "Jakub Kiwior",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Arsenal FC",
    "competition_id": "GB1",
    "stadium_name": "Emirates Stadium",
    "stadium_capacity": 60704
  }
},
{
  "_id": 435338,
  "full_name": "Gabriel",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 75000000
  },
  "club": {
    "name": "Arsenal FC",
    "competition_id": "GB1",
    "stadium_name": "Emirates Stadium",
    "stadium_capacity": 60704
  }
},
{
  "_id": 357662,
  "full_name": "Declan Rice",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 120000000
  },
  "club": {
    "name": "Arsenal FC",
    "competition_id": "GB1",
    "stadium_name": "Emirates Stadium",
    "stadium_capacity": 60704
  }
},
{
  "_id": 495666,
  "full_name": "William Saliba",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 100000000
  },
  "club": {
    "name": "Arsenal FC",
    "competition_id": "GB1",
    "stadium_name": "Emirates Stadium",
    "stadium_capacity": 60704
  }
},
{
  "_id": 423440,
  "full_name": "Martín Zubimendi",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "Arsenal FC",
    "competition_id": "GB1",
    "stadium_name": "Emirates Stadium",
    "stadium_capacity": 60704
  }
},
{
  "_id": 363205,
  "full_name": "Gabriel Jesus",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "Arsenal FC",
    "competition_id": "GB1",
    "stadium_name": "Emirates Stadium",
    "stadium_capacity": 60704
  }
},
{
  "_id": 479999,
  "full_name": "Eberechi Eze",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 65000000
  },
  "club": {
    "name": "Arsenal FC",
    "competition_id": "GB1",
    "stadium_name": "Emirates Stadium",
    "stadium_capacity": 60704
  }
},
{
  "_id": 502821,
  "full_name": "Riccardo Calafiori",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Arsenal FC",
    "competition_id": "GB1",
    "stadium_name": "Emirates Stadium",
    "stadium_capacity": 60704
  }
},
{
  "_id": 433177,
  "full_name": "Bukayo Saka",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 150000000
  },
  "club": {
    "name": "Arsenal FC",
    "competition_id": "GB1",
    "stadium_name": "Emirates Stadium",
    "stadium_capacity": 60704
  }
},
{
  "_id": 420243,
  "full_name": "Jurriën Timber",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Arsenal FC",
    "competition_id": "GB1",
    "stadium_name": "Emirates Stadium",
    "stadium_capacity": 60704
  }
},
{
  "_id": 192279,
  "full_name": "Kepa Arrizabalaga",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Arsenal FC",
    "competition_id": "GB1",
    "stadium_name": "Emirates Stadium",
    "stadium_capacity": 60704
  }
},
{
  "_id": 144028,
  "full_name": "Leandro Trossard",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 38000000
  },
  "club": {
    "name": "Arsenal FC",
    "competition_id": "GB1",
    "stadium_name": "Emirates Stadium",
    "stadium_capacity": 60704
  }
},
{
  "_id": 5947,
  "full_name": "Daniele De Rossi",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 38000000
  },
  "club": {
    "name": "Associazione Sportiva Roma",
    "competition_id": "IT1",
    "stadium_name": "Olimpico di Roma",
    "stadium_capacity": 70634
  }
},
{
  "_id": 5958,
  "full_name": "Francesco Totti",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Associazione Sportiva Roma",
    "competition_id": "IT1",
    "stadium_name": "Olimpico di Roma",
    "stadium_capacity": 70634
  }
},
{
  "_id": 18301,
  "full_name": "Maicon",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "Associazione Sportiva Roma",
    "competition_id": "IT1",
    "stadium_name": "Olimpico di Roma",
    "stadium_capacity": 70634
  }
},
{
  "_id": 964580,
  "full_name": "Wesley",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Associazione Sportiva Roma",
    "competition_id": "IT1",
    "stadium_name": "Olimpico di Roma",
    "stadium_capacity": 70634
  }
},
{
  "_id": 813137,
  "full_name": "Niccolò Pisilli",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Associazione Sportiva Roma",
    "competition_id": "IT1",
    "stadium_name": "Olimpico di Roma",
    "stadium_capacity": 70634
  }
},
{
  "_id": 648046,
  "full_name": "Evan Ferguson",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 65000000
  },
  "club": {
    "name": "Associazione Sportiva Roma",
    "competition_id": "IT1",
    "stadium_name": "Olimpico di Roma",
    "stadium_capacity": 70634
  }
},
{
  "_id": 624690,
  "full_name": "Manu Koné",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Associazione Sportiva Roma",
    "competition_id": "IT1",
    "stadium_name": "Olimpico di Roma",
    "stadium_capacity": 70634
  }
},
{
  "_id": 668951,
  "full_name": "Matías Soulé",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Associazione Sportiva Roma",
    "competition_id": "IT1",
    "stadium_name": "Olimpico di Roma",
    "stadium_capacity": 70634
  }
},
{
  "_id": 326029,
  "full_name": "Donyell Malen",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Associazione Sportiva Roma",
    "competition_id": "IT1",
    "stadium_name": "Olimpico di Roma",
    "stadium_capacity": 70634
  }
},
{
  "_id": 281769,
  "full_name": "Mario Hermoso",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Associazione Sportiva Roma",
    "competition_id": "IT1",
    "stadium_name": "Olimpico di Roma",
    "stadium_capacity": 70634
  }
},
{
  "_id": 277179,
  "full_name": "Angeliño",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Associazione Sportiva Roma",
    "competition_id": "IT1",
    "stadium_name": "Olimpico di Roma",
    "stadium_capacity": 70634
  }
},
{
  "_id": 338670,
  "full_name": "Mile Svilar",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Associazione Sportiva Roma",
    "competition_id": "IT1",
    "stadium_name": "Olimpico di Roma",
    "stadium_capacity": 70634
  }
},
{
  "_id": 343537,
  "full_name": "Artem Dovbyk",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Associazione Sportiva Roma",
    "competition_id": "IT1",
    "stadium_name": "Olimpico di Roma",
    "stadium_capacity": 70634
  }
},
{
  "_id": 286297,
  "full_name": "Lorenzo Pellegrini",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Associazione Sportiva Roma",
    "competition_id": "IT1",
    "stadium_name": "Olimpico di Roma",
    "stadium_capacity": 70634
  }
},
{
  "_id": 256448,
  "full_name": "Gianluca Mancini",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Associazione Sportiva Roma",
    "competition_id": "IT1",
    "stadium_name": "Olimpico di Roma",
    "stadium_capacity": 70634
  }
},
{
  "_id": 387626,
  "full_name": "Leon Bailey",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Associazione Sportiva Roma",
    "competition_id": "IT1",
    "stadium_name": "Olimpico di Roma",
    "stadium_capacity": 70634
  }
},
{
  "_id": 371149,
  "full_name": "Evan Ndicka",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Associazione Sportiva Roma",
    "competition_id": "IT1",
    "stadium_name": "Olimpico di Roma",
    "stadium_capacity": 70634
  }
},
{
  "_id": 206050,
  "full_name": "Paulo Dybala",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 110000000
  },
  "club": {
    "name": "Associazione Sportiva Roma",
    "competition_id": "IT1",
    "stadium_name": "Olimpico di Roma",
    "stadium_capacity": 70634
  }
},
{
  "_id": 39728,
  "full_name": "Mats Hummels",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Associazione Sportiva Roma",
    "competition_id": "IT1",
    "stadium_name": "Olimpico di Roma",
    "stadium_capacity": 70634
  }
},
{
  "_id": 94529,
  "full_name": "Stephan El Shaarawy",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Associazione Sportiva Roma",
    "competition_id": "IT1",
    "stadium_name": "Olimpico di Roma",
    "stadium_capacity": 70634
  }
},
{
  "_id": 7767,
  "full_name": "Fernando Torres",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Atlético de Madrid",
    "competition_id": "ES1",
    "stadium_name": "Riyadh Air Metropolitano",
    "stadium_capacity": 70460
  }
},
{
  "_id": 7980,
  "full_name": "David Villa",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Atlético de Madrid",
    "competition_id": "ES1",
    "stadium_name": "Riyadh Air Metropolitano",
    "stadium_capacity": 70460
  }
},
{
  "_id": 844637,
  "full_name": "Marc Pubill",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Atlético de Madrid",
    "competition_id": "ES1",
    "stadium_name": "Riyadh Air Metropolitano",
    "stadium_capacity": 70460
  }
},
{
  "_id": 742201,
  "full_name": "Giuliano Simeone",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Atlético de Madrid",
    "competition_id": "ES1",
    "stadium_name": "Riyadh Air Metropolitano",
    "stadium_capacity": 70460
  }
},
{
  "_id": 775605,
  "full_name": "Pablo Barrios",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Atlético de Madrid",
    "competition_id": "ES1",
    "stadium_name": "Riyadh Air Metropolitano",
    "stadium_capacity": 70460
  }
},
{
  "_id": 548111,
  "full_name": "Álex Baena",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Atlético de Madrid",
    "competition_id": "ES1",
    "stadium_name": "Riyadh Air Metropolitano",
    "stadium_capacity": 70460
  }
},
{
  "_id": 576024,
  "full_name": "Julián Alvarez",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 100000000
  },
  "club": {
    "name": "Atlético de Madrid",
    "competition_id": "ES1",
    "stadium_name": "Riyadh Air Metropolitano",
    "stadium_capacity": 70460
  }
},
{
  "_id": 351809,
  "full_name": "Robin Le Normand",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Atlético de Madrid",
    "competition_id": "ES1",
    "stadium_name": "Riyadh Air Metropolitano",
    "stadium_capacity": 70460
  }
},
{
  "_id": 282411,
  "full_name": "Marcos Llorente",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "Atlético de Madrid",
    "competition_id": "ES1",
    "stadium_name": "Riyadh Air Metropolitano",
    "stadium_capacity": 70460
  }
},
{
  "_id": 250845,
  "full_name": "José María Giménez",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Atlético de Madrid",
    "competition_id": "ES1",
    "stadium_name": "Riyadh Air Metropolitano",
    "stadium_capacity": 70460
  }
},
{
  "_id": 424042,
  "full_name": "Nahuel Molina",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Atlético de Madrid",
    "competition_id": "ES1",
    "stadium_name": "Riyadh Air Metropolitano",
    "stadium_capacity": 70460
  }
},
{
  "_id": 404418,
  "full_name": "Dávid Hancko",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Atlético de Madrid",
    "competition_id": "ES1",
    "stadium_name": "Riyadh Air Metropolitano",
    "stadium_capacity": 70460
  }
},
{
  "_id": 125781,
  "full_name": "Antoine Griezmann",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 150000000
  },
  "club": {
    "name": "Atlético de Madrid",
    "competition_id": "ES1",
    "stadium_name": "Riyadh Air Metropolitano",
    "stadium_capacity": 70460
  }
},
{
  "_id": 182904,
  "full_name": "Clément Lenglet",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Atlético de Madrid",
    "competition_id": "ES1",
    "stadium_name": "Riyadh Air Metropolitano",
    "stadium_capacity": 70460
  }
},
{
  "_id": 121483,
  "full_name": "Jan Oblak",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 100000000
  },
  "club": {
    "name": "Atlético de Madrid",
    "competition_id": "ES1",
    "stadium_name": "Riyadh Air Metropolitano",
    "stadium_capacity": 70460
  }
},
{
  "_id": 67082,
  "full_name": "Vitolo",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Atlético de Madrid",
    "competition_id": "ES1",
    "stadium_name": "Riyadh Air Metropolitano",
    "stadium_capacity": 70460
  }
},
{
  "_id": 74229,
  "full_name": "Koke",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Atlético de Madrid",
    "competition_id": "ES1",
    "stadium_name": "Riyadh Air Metropolitano",
    "stadium_capacity": 70460
  }
},
{
  "_id": 1364454,
  "full_name": "Christian Kofane",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Bayer 04 Leverkusen",
    "competition_id": "L1",
    "stadium_name": "BayArena",
    "stadium_capacity": 30210
  }
},
{
  "_id": 730581,
  "full_name": "Loïc Badé",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Bayer 04 Leverkusen",
    "competition_id": "L1",
    "stadium_name": "BayArena",
    "stadium_capacity": 30210
  }
},
{
  "_id": 905011,
  "full_name": "Ibrahim Maza",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Bayer 04 Leverkusen",
    "competition_id": "L1",
    "stadium_name": "BayArena",
    "stadium_capacity": 30210
  }
},
{
  "_id": 810895,
  "full_name": "Eliesse Ben Seghir",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Bayer 04 Leverkusen",
    "competition_id": "L1",
    "stadium_name": "BayArena",
    "stadium_capacity": 30210
  }
},
{
  "_id": 564545,
  "full_name": "Edmond Tapsoba",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Bayer 04 Leverkusen",
    "competition_id": "L1",
    "stadium_name": "BayArena",
    "stadium_capacity": 30210
  }
},
{
  "_id": 632349,
  "full_name": "Jarell Quansah",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Bayer 04 Leverkusen",
    "competition_id": "L1",
    "stadium_name": "BayArena",
    "stadium_capacity": 30210
  }
},
{
  "_id": 242086,
  "full_name": "Patrik Schick",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Bayer 04 Leverkusen",
    "competition_id": "L1",
    "stadium_name": "BayArena",
    "stadium_capacity": 30210
  }
},
{
  "_id": 401578,
  "full_name": "Exequiel Palacios",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Bayer 04 Leverkusen",
    "competition_id": "L1",
    "stadium_name": "BayArena",
    "stadium_capacity": 30210
  }
},
{
  "_id": 442891,
  "full_name": "Martin Terrier",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Bayer 04 Leverkusen",
    "competition_id": "L1",
    "stadium_name": "BayArena",
    "stadium_capacity": 30210
  }
},
{
  "_id": 467437,
  "full_name": "Malik Tillman",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Bayer 04 Leverkusen",
    "competition_id": "L1",
    "stadium_name": "BayArena",
    "stadium_capacity": 30210
  }
},
{
  "_id": 193082,
  "full_name": "Alejandro Grimaldo",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Bayer 04 Leverkusen",
    "competition_id": "L1",
    "stadium_name": "BayArena",
    "stadium_capacity": 30210
  }
},
{
  "_id": 796297,
  "full_name": "Jobe Bellingham",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Borussia Dortmund",
    "competition_id": "L1",
    "stadium_name": "SIGNAL IDUNA PARK",
    "stadium_capacity": 81365
  }
},
{
  "_id": 578392,
  "full_name": "Maximilian Beier",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Borussia Dortmund",
    "competition_id": "L1",
    "stadium_name": "SIGNAL IDUNA PARK",
    "stadium_capacity": 81365
  }
},
{
  "_id": 270541,
  "full_name": "Serhou Guirassy",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Borussia Dortmund",
    "competition_id": "L1",
    "stadium_name": "SIGNAL IDUNA PARK",
    "stadium_capacity": 81365
  }
},
{
  "_id": 257814,
  "full_name": "Gregor Kobel",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Borussia Dortmund",
    "competition_id": "L1",
    "stadium_name": "SIGNAL IDUNA PARK",
    "stadium_capacity": 81365
  }
},
{
  "_id": 496094,
  "full_name": "Karim Adeyemi",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Borussia Dortmund",
    "competition_id": "L1",
    "stadium_name": "SIGNAL IDUNA PARK",
    "stadium_capacity": 81365
  }
},
{
  "_id": 406640,
  "full_name": "Felix Nmecha",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Borussia Dortmund",
    "competition_id": "L1",
    "stadium_name": "SIGNAL IDUNA PARK",
    "stadium_capacity": 81365
  }
},
{
  "_id": 388198,
  "full_name": "Nico Schlotterbeck",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Borussia Dortmund",
    "competition_id": "L1",
    "stadium_name": "SIGNAL IDUNA PARK",
    "stadium_capacity": 81365
  }
},
{
  "_id": 504215,
  "full_name": "Giovanni Reyna",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 42000000
  },
  "club": {
    "name": "Borussia Dortmund",
    "competition_id": "L1",
    "stadium_name": "SIGNAL IDUNA PARK",
    "stadium_capacity": 81365
  }
},
{
  "_id": 166601,
  "full_name": "Niklas Süle",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Borussia Dortmund",
    "competition_id": "L1",
    "stadium_name": "SIGNAL IDUNA PARK",
    "stadium_capacity": 81365
  }
},
{
  "_id": 187492,
  "full_name": "Julian Brandt",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Borussia Dortmund",
    "competition_id": "L1",
    "stadium_name": "SIGNAL IDUNA PARK",
    "stadium_capacity": 81365
  }
},
{
  "_id": 119296,
  "full_name": "Emre Can",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Borussia Dortmund",
    "competition_id": "L1",
    "stadium_name": "SIGNAL IDUNA PARK",
    "stadium_capacity": 81365
  }
},
{
  "_id": 106987,
  "full_name": "Marcel Sabitzer",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 42000000
  },
  "club": {
    "name": "Borussia Dortmund",
    "competition_id": "L1",
    "stadium_name": "SIGNAL IDUNA PARK",
    "stadium_capacity": 81365
  }
},
{
  "_id": 278332,
  "full_name": "Florian Neuhaus",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 38000000
  },
  "club": {
    "name": "Borussia Mönchengladbach",
    "competition_id": "L1",
    "stadium_name": "Stadion im Borussia-Park",
    "stadium_capacity": 54042
  }
},
{
  "_id": 192635,
  "full_name": "Nico Elvedi",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Borussia Mönchengladbach",
    "competition_id": "L1",
    "stadium_name": "Stadion im Borussia-Park",
    "stadium_capacity": 54042
  }
},
{
  "_id": 931838,
  "full_name": "Hugo Larsson",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Eintracht Frankfurt",
    "competition_id": "L1",
    "stadium_name": "Deutsche Bank Park",
    "stadium_capacity": 59500
  }
},
{
  "_id": 816585,
  "full_name": "Can Uzun",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Eintracht Frankfurt",
    "competition_id": "L1",
    "stadium_name": "Deutsche Bank Park",
    "stadium_capacity": 59500
  }
},
{
  "_id": 585959,
  "full_name": "Arnaud Kalimuendo",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Eintracht Frankfurt",
    "competition_id": "L1",
    "stadium_name": "Deutsche Bank Park",
    "stadium_capacity": 59500
  }
},
{
  "_id": 691892,
  "full_name": "Nathaniel Brown",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Eintracht Frankfurt",
    "competition_id": "L1",
    "stadium_name": "Deutsche Bank Park",
    "stadium_capacity": 59500
  }
},
{
  "_id": 333647,
  "full_name": "Jonathan Burkardt",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Eintracht Frankfurt",
    "competition_id": "L1",
    "stadium_name": "Deutsche Bank Park",
    "stadium_capacity": 59500
  }
},
{
  "_id": 179184,
  "full_name": "Michy Batshuayi",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Eintracht Frankfurt",
    "competition_id": "L1",
    "stadium_name": "Deutsche Bank Park",
    "stadium_capacity": 59500
  }
},
{
  "_id": 74842,
  "full_name": "Mario Götze",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Eintracht Frankfurt",
    "competition_id": "L1",
    "stadium_name": "Deutsche Bank Park",
    "stadium_capacity": 59500
  }
},
{
  "_id": 2219,
  "full_name": "Philipp Lahm",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Bayern Munich",
    "competition_id": "L1",
    "stadium_name": "Allianz Arena",
    "stadium_capacity": 75000
  }
},
{
  "_id": 7476,
  "full_name": "Xabi Alonso",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Bayern Munich",
    "competition_id": "L1",
    "stadium_name": "Allianz Arena",
    "stadium_capacity": 75000
  }
},
{
  "_id": 17259,
  "full_name": "Manuel Neuer",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Bayern Munich",
    "competition_id": "L1",
    "stadium_name": "Allianz Arena",
    "stadium_capacity": 75000
  }
},
{
  "_id": 1075147,
  "full_name": "Lennart Karl",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Bayern Munich",
    "competition_id": "L1",
    "stadium_name": "Allianz Arena",
    "stadium_capacity": 75000
  }
},
{
  "_id": 792380,
  "full_name": "Aleksandar Pavlovic",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 90000000
  },
  "club": {
    "name": "Bayern Munich",
    "competition_id": "L1",
    "stadium_name": "Allianz Arena",
    "stadium_capacity": 75000
  }
},
{
  "_id": 776890,
  "full_name": "Nicolas Jackson",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Bayern Munich",
    "competition_id": "L1",
    "stadium_name": "Allianz Arena",
    "stadium_capacity": 75000
  }
},
{
  "_id": 822959,
  "full_name": "Tom Bischof",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Bayern Munich",
    "competition_id": "L1",
    "stadium_name": "Allianz Arena",
    "stadium_capacity": 75000
  }
},
{
  "_id": 566723,
  "full_name": "Michael Olise",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 150000000
  },
  "club": {
    "name": "Bayern Munich",
    "competition_id": "L1",
    "stadium_name": "Allianz Arena",
    "stadium_capacity": 75000
  }
},
{
  "_id": 580195,
  "full_name": "Jamal Musiala",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 140000000
  },
  "club": {
    "name": "Bayern Munich",
    "competition_id": "L1",
    "stadium_name": "Allianz Arena",
    "stadium_capacity": 75000
  }
},
{
  "_id": 344695,
  "full_name": "Dayot Upamecano",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Bayern Munich",
    "competition_id": "L1",
    "stadium_name": "Allianz Arena",
    "stadium_capacity": 75000
  }
},
{
  "_id": 483046,
  "full_name": "Josip Stanisic",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Bayern Munich",
    "competition_id": "L1",
    "stadium_name": "Allianz Arena",
    "stadium_capacity": 75000
  }
},
{
  "_id": 503482,
  "full_name": "Min-jae Kim",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Bayern Munich",
    "competition_id": "L1",
    "stadium_name": "Allianz Arena",
    "stadium_capacity": 75000
  }
},
{
  "_id": 424204,
  "full_name": "Alphonso Davies",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "Bayern Munich",
    "competition_id": "L1",
    "stadium_name": "Allianz Arena",
    "stadium_capacity": 75000
  }
},
{
  "_id": 353892,
  "full_name": "Hiroki Ito",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Bayern Munich",
    "competition_id": "L1",
    "stadium_name": "Allianz Arena",
    "stadium_capacity": 75000
  }
},
{
  "_id": 480692,
  "full_name": "Luis Díaz",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 85000000
  },
  "club": {
    "name": "Bayern Munich",
    "competition_id": "L1",
    "stadium_name": "Allianz Arena",
    "stadium_capacity": 75000
  }
},
{
  "_id": 132098,
  "full_name": "Harry Kane",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 150000000
  },
  "club": {
    "name": "Bayern Munich",
    "competition_id": "L1",
    "stadium_name": "Allianz Arena",
    "stadium_capacity": 75000
  }
},
{
  "_id": 153084,
  "full_name": "Leon Goretzka",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Bayern Munich",
    "competition_id": "L1",
    "stadium_name": "Allianz Arena",
    "stadium_capacity": 75000
  }
},
{
  "_id": 170986,
  "full_name": "Raphaël Guerreiro",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Bayern Munich",
    "competition_id": "L1",
    "stadium_name": "Allianz Arena",
    "stadium_capacity": 75000
  }
},
{
  "_id": 159471,
  "full_name": "Serge Gnabry",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 90000000
  },
  "club": {
    "name": "Bayern Munich",
    "competition_id": "L1",
    "stadium_name": "Allianz Arena",
    "stadium_capacity": 75000
  }
},
{
  "_id": 161056,
  "full_name": "Joshua Kimmich",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 90000000
  },
  "club": {
    "name": "Bayern Munich",
    "competition_id": "L1",
    "stadium_name": "Allianz Arena",
    "stadium_capacity": 75000
  }
},
{
  "_id": 223967,
  "full_name": "Konrad Laimer",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "Bayern Munich",
    "competition_id": "L1",
    "stadium_name": "Allianz Arena",
    "stadium_capacity": 75000
  }
},
{
  "_id": 196357,
  "full_name": "Jonathan Tah",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Bayern Munich",
    "competition_id": "L1",
    "stadium_name": "Allianz Arena",
    "stadium_capacity": 75000
  }
},
{
  "_id": 44017,
  "full_name": "Javi Martínez",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Bayern Munich",
    "competition_id": "L1",
    "stadium_name": "Allianz Arena",
    "stadium_capacity": 75000
  }
},
{
  "_id": 937941,
  "full_name": "Thierno Barry",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Everton FC",
    "competition_id": "GB1",
    "stadium_name": "Hill Dickinson Stadium",
    "stadium_capacity": 52769
  }
},
{
  "_id": 866655,
  "full_name": "Tyler Dibling",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Everton FC",
    "competition_id": "GB1",
    "stadium_name": "Hill Dickinson Stadium",
    "stadium_capacity": 52769
  }
},
{
  "_id": 661053,
  "full_name": "Jarrad Branthwaite",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Everton FC",
    "competition_id": "GB1",
    "stadium_name": "Hill Dickinson Stadium",
    "stadium_capacity": 52769
  }
},
{
  "_id": 623570,
  "full_name": "Iliman Ndiaye",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Everton FC",
    "competition_id": "GB1",
    "stadium_name": "Hill Dickinson Stadium",
    "stadium_capacity": 52769
  }
},
{
  "_id": 505219,
  "full_name": "James Garner",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Everton FC",
    "competition_id": "GB1",
    "stadium_name": "Hill Dickinson Stadium",
    "stadium_capacity": 52769
  }
},
{
  "_id": 475188,
  "full_name": "Kiernan Dewsbury-Hall",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Everton FC",
    "competition_id": "GB1",
    "stadium_name": "Hill Dickinson Stadium",
    "stadium_capacity": 52769
  }
},
{
  "_id": 203460,
  "full_name": "Jack Grealish",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 100000000
  },
  "club": {
    "name": "Everton FC",
    "competition_id": "GB1",
    "stadium_name": "Hill Dickinson Stadium",
    "stadium_capacity": 52769
  }
},
{
  "_id": 130164,
  "full_name": "Jordan Pickford",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Everton FC",
    "competition_id": "GB1",
    "stadium_name": "Hill Dickinson Stadium",
    "stadium_capacity": 52769
  }
},
{
  "_id": 126665,
  "full_name": "Idrissa Gueye",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Everton FC",
    "competition_id": "GB1",
    "stadium_name": "Hill Dickinson Stadium",
    "stadium_capacity": 52769
  }
},
{
  "_id": 118534,
  "full_name": "Michael Keane",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Everton FC",
    "competition_id": "GB1",
    "stadium_name": "Hill Dickinson Stadium",
    "stadium_capacity": 52769
  }
},
{
  "_id": 3109,
  "full_name": "Steven Gerrard",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Liverpool FC",
    "competition_id": "GB1",
    "stadium_name": "Anfield",
    "stadium_capacity": 61276
  }
},
{
  "_id": 1108466,
  "full_name": "Rio Ngumoha",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Liverpool FC",
    "competition_id": "GB1",
    "stadium_name": "Anfield",
    "stadium_capacity": 61276
  }
},
{
  "_id": 709726,
  "full_name": "Hugo Ekitiké",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 90000000
  },
  "club": {
    "name": "Liverpool FC",
    "competition_id": "GB1",
    "stadium_name": "Anfield",
    "stadium_capacity": 61276
  }
},
{
  "_id": 730861,
  "full_name": "Milos Kerkez",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Liverpool FC",
    "competition_id": "GB1",
    "stadium_name": "Anfield",
    "stadium_capacity": 61276
  }
},
{
  "_id": 624258,
  "full_name": "Conor Bradley",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Liverpool FC",
    "competition_id": "GB1",
    "stadium_name": "Anfield",
    "stadium_capacity": 61276
  }
},
{
  "_id": 598577,
  "full_name": "Florian Wirtz",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 140000000
  },
  "club": {
    "name": "Liverpool FC",
    "competition_id": "GB1",
    "stadium_name": "Anfield",
    "stadium_capacity": 61276
  }
},
{
  "_id": 534033,
  "full_name": "Alexis Mac Allister",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 100000000
  },
  "club": {
    "name": "Liverpool FC",
    "competition_id": "GB1",
    "stadium_name": "Anfield",
    "stadium_capacity": 61276
  }
},
{
  "_id": 565822,
  "full_name": "Harvey Elliott",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Liverpool FC",
    "competition_id": "GB1",
    "stadium_name": "Anfield",
    "stadium_capacity": 61276
  }
},
{
  "_id": 341092,
  "full_name": "Federico Chiesa",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Liverpool FC",
    "competition_id": "GB1",
    "stadium_name": "Anfield",
    "stadium_capacity": 61276
  }
},
{
  "_id": 234803,
  "full_name": "Andrew Robertson",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "Liverpool FC",
    "competition_id": "GB1",
    "stadium_name": "Anfield",
    "stadium_capacity": 61276
  }
},
{
  "_id": 256178,
  "full_name": "Joe Gomez",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 42000000
  },
  "club": {
    "name": "Liverpool FC",
    "competition_id": "GB1",
    "stadium_name": "Anfield",
    "stadium_capacity": 61276
  }
},
{
  "_id": 349066,
  "full_name": "Alexander Isak",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 140000000
  },
  "club": {
    "name": "Liverpool FC",
    "competition_id": "GB1",
    "stadium_name": "Anfield",
    "stadium_capacity": 61276
  }
},
{
  "_id": 433188,
  "full_name": "Curtis Jones",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Liverpool FC",
    "competition_id": "GB1",
    "stadium_name": "Anfield",
    "stadium_capacity": 61276
  }
},
{
  "_id": 434675,
  "full_name": "Cody Gakpo",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Liverpool FC",
    "competition_id": "GB1",
    "stadium_name": "Anfield",
    "stadium_capacity": 61276
  }
},
{
  "_id": 451276,
  "full_name": "Dominik Szoboszlai",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 100000000
  },
  "club": {
    "name": "Liverpool FC",
    "competition_id": "GB1",
    "stadium_name": "Anfield",
    "stadium_capacity": 61276
  }
},
{
  "_id": 484547,
  "full_name": "Jeremie Frimpong",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Liverpool FC",
    "competition_id": "GB1",
    "stadium_name": "Anfield",
    "stadium_capacity": 61276
  }
},
{
  "_id": 502676,
  "full_name": "Giorgi Mamardashvili",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Liverpool FC",
    "competition_id": "GB1",
    "stadium_name": "Anfield",
    "stadium_capacity": 61276
  }
},
{
  "_id": 478573,
  "full_name": "Ryan Gravenberch",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 90000000
  },
  "club": {
    "name": "Liverpool FC",
    "competition_id": "GB1",
    "stadium_name": "Anfield",
    "stadium_capacity": 61276
  }
},
{
  "_id": 357119,
  "full_name": "Ibrahima Konaté",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Liverpool FC",
    "competition_id": "GB1",
    "stadium_name": "Anfield",
    "stadium_capacity": 61276
  }
},
{
  "_id": 148455,
  "full_name": "Mohamed Salah",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 150000000
  },
  "club": {
    "name": "Liverpool FC",
    "competition_id": "GB1",
    "stadium_name": "Anfield",
    "stadium_capacity": 61276
  }
},
{
  "_id": 139208,
  "full_name": "Virgil van Dijk",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 100000000
  },
  "club": {
    "name": "Liverpool FC",
    "competition_id": "GB1",
    "stadium_name": "Anfield",
    "stadium_capacity": 61276
  }
},
{
  "_id": 105470,
  "full_name": "Alisson",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 90000000
  },
  "club": {
    "name": "Liverpool FC",
    "competition_id": "GB1",
    "stadium_name": "Anfield",
    "stadium_capacity": 61276
  }
},
{
  "_id": 60444,
  "full_name": "Thiago Alcántara",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Liverpool FC",
    "competition_id": "GB1",
    "stadium_name": "Anfield",
    "stadium_capacity": 61276
  }
},
{
  "_id": 82105,
  "full_name": "Joel Matip",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Liverpool FC",
    "competition_id": "GB1",
    "stadium_name": "Anfield",
    "stadium_capacity": 61276
  }
},
{
  "_id": 649317,
  "full_name": "Jhon Durán",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Fenerbahce",
    "competition_id": "TR1",
    "stadium_name": "Chobani Stadyumu FB Şükrü Saracoğlu Spor Kompleksi",
    "stadium_capacity": 47430
  }
},
{
  "_id": 287579,
  "full_name": "Sofyan Amrabat",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Fenerbahce",
    "competition_id": "TR1",
    "stadium_name": "Chobani Stadyumu FB Şükrü Saracoğlu Spor Kompleksi",
    "stadium_capacity": 47430
  }
},
{
  "_id": 320141,
  "full_name": "Çağlar Söyüncü",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Fenerbahce",
    "competition_id": "TR1",
    "stadium_name": "Chobani Stadyumu FB Şükrü Saracoğlu Spor Kompleksi",
    "stadium_capacity": 47430
  }
},
{
  "_id": 231572,
  "full_name": "Nélson Semedo",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Fenerbahce",
    "competition_id": "TR1",
    "stadium_name": "Chobani Stadyumu FB Şükrü Saracoğlu Spor Kompleksi",
    "stadium_capacity": 47430
  }
},
{
  "_id": 296622,
  "full_name": "Marco Asensio",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 90000000
  },
  "club": {
    "name": "Fenerbahce",
    "competition_id": "TR1",
    "stadium_name": "Chobani Stadyumu FB Şükrü Saracoğlu Spor Kompleksi",
    "stadium_capacity": 47430
  }
},
{
  "_id": 433049,
  "full_name": "Youssef En-Nesyri",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Fenerbahce",
    "competition_id": "TR1",
    "stadium_name": "Chobani Stadyumu FB Şükrü Saracoğlu Spor Kompleksi",
    "stadium_capacity": 47430
  }
},
{
  "_id": 225083,
  "full_name": "N'Golo Kanté",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 100000000
  },
  "club": {
    "name": "Fenerbahce",
    "competition_id": "TR1",
    "stadium_name": "Chobani Stadyumu FB Şükrü Saracoğlu Spor Kompleksi",
    "stadium_capacity": 47430
  }
},
{
  "_id": 191614,
  "full_name": "Fred",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Fenerbahce",
    "competition_id": "TR1",
    "stadium_name": "Chobani Stadyumu FB Şükrü Saracoğlu Spor Kompleksi",
    "stadium_capacity": 47430
  }
},
{
  "_id": 204069,
  "full_name": "Milan Škriniar",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 65000000
  },
  "club": {
    "name": "Fenerbahce",
    "competition_id": "TR1",
    "stadium_name": "Chobani Stadyumu FB Şükrü Saracoğlu Spor Kompleksi",
    "stadium_capacity": 47430
  }
},
{
  "_id": 39983,
  "full_name": "Leonardo Bonucci",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Fenerbahce",
    "competition_id": "TR1",
    "stadium_name": "Chobani Stadyumu FB Şükrü Saracoğlu Spor Kompleksi",
    "stadium_capacity": 47430
  }
},
{
  "_id": 643574,
  "full_name": "Kaishu Sano",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "1.FSV Mainz 05",
    "competition_id": "L1",
    "stadium_name": "Mewa Arena",
    "stadium_capacity": 33305
  }
},
{
  "_id": 537598,
  "full_name": "Fábio Vieira",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Hamburger SV",
    "competition_id": "L1",
    "stadium_name": "Volksparkstadion",
    "stadium_capacity": 57000
  }
},
{
  "_id": 157635,
  "full_name": "Yussuf Poulsen",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Hamburger SV",
    "competition_id": "L1",
    "stadium_name": "Volksparkstadion",
    "stadium_capacity": 57000
  }
},
{
  "_id": 29401,
  "full_name": "Sami Khedira",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Hertha BSC",
    "competition_id": "L1",
    "stadium_name": "Olympiastadion Berlin",
    "stadium_capacity": 74667
  }
},
{
  "_id": 19726,
  "full_name": "Nemanja Vidic‎",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 37000000
  },
  "club": {
    "name": "Inter Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 930781,
  "full_name": "Pio Esposito",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Inter Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 827734,
  "full_name": "Ange-Yoan Bonny",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Inter Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 668207,
  "full_name": "Petar Sučić",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Inter Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 315853,
  "full_name": "Alessandro Bastoni",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "Inter Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 255942,
  "full_name": "Nicolò Barella",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "Inter Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 321528,
  "full_name": "Denzel Dumfries",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Inter Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 318528,
  "full_name": "Marcus Thuram",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 75000000
  },
  "club": {
    "name": "Inter Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 394300,
  "full_name": "Davide Frattesi",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Inter Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 441986,
  "full_name": "Yann Bisseck",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Inter Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 406625,
  "full_name": "Lautaro Martínez",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 110000000
  },
  "club": {
    "name": "Inter Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 126414,
  "full_name": "Hakan Çalhanoğlu",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Inter Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 181136,
  "full_name": "Piotr Zielinski",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Inter Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 198116,
  "full_name": "Federico Dimarco",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Inter Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 111196,
  "full_name": "Stefan de Vrij",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Inter Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 55735,
  "full_name": "Henrikh Mkhitaryan",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 37000000
  },
  "club": {
    "name": "Inter Milan",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Meazza",
    "stadium_capacity": 75923
  }
},
{
  "_id": 9594,
  "full_name": "Vincent Kompany",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "RSC Anderlecht",
    "competition_id": "BE1",
    "stadium_name": "Lotto Park",
    "stadium_capacity": 21900
  }
},
{
  "_id": 102226,
  "full_name": "Thorgan Hazard",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "RSC Anderlecht",
    "competition_id": "BE1",
    "stadium_name": "Lotto Park",
    "stadium_capacity": 21900
  }
},
{
  "_id": 43250,
  "full_name": "Jan Vertonghen",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "RSC Anderlecht",
    "competition_id": "BE1",
    "stadium_name": "Lotto Park",
    "stadium_capacity": 21900
  }
},
{
  "_id": 927353,
  "full_name": "Johan Manzambi",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "SC Freiburg",
    "competition_id": "L1",
    "stadium_name": "Europa-Park Stadion",
    "stadium_capacity": 34700
  }
},
{
  "_id": 190284,
  "full_name": "Maximilian Eggestein",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "SC Freiburg",
    "competition_id": "L1",
    "stadium_name": "Europa-Park Stadion",
    "stadium_capacity": 34700
  }
},
{
  "_id": 124502,
  "full_name": "Matthias Ginter",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "SC Freiburg",
    "competition_id": "L1",
    "stadium_name": "Europa-Park Stadion",
    "stadium_capacity": 34700
  }
},
{
  "_id": 6288,
  "full_name": "Mario Gómez",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 42000000
  },
  "club": {
    "name": "VfB Stuttgart",
    "competition_id": "L1",
    "stadium_name": "MHPArena Stuttgart",
    "stadium_capacity": 60449
  }
},
{
  "_id": 924117,
  "full_name": "Finn Jeltsch",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "VfB Stuttgart",
    "competition_id": "L1",
    "stadium_name": "MHPArena Stuttgart",
    "stadium_capacity": 60449
  }
},
{
  "_id": 654982,
  "full_name": "Bilal El Khannouss",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "VfB Stuttgart",
    "competition_id": "L1",
    "stadium_name": "MHPArena Stuttgart",
    "stadium_capacity": 60449
  }
},
{
  "_id": 518505,
  "full_name": "Jamie Leweling",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "VfB Stuttgart",
    "competition_id": "L1",
    "stadium_name": "MHPArena Stuttgart",
    "stadium_capacity": 60449
  }
},
{
  "_id": 344598,
  "full_name": "Dan-Axel Zagadou",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "VfB Stuttgart",
    "competition_id": "L1",
    "stadium_name": "MHPArena Stuttgart",
    "stadium_capacity": 60449
  }
},
{
  "_id": 443710,
  "full_name": "Angelo Stiller",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "VfB Stuttgart",
    "competition_id": "L1",
    "stadium_name": "MHPArena Stuttgart",
    "stadium_capacity": 60449
  }
},
{
  "_id": 746910,
  "full_name": "Mohamed Amoura",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "VfL Wolfsburg",
    "competition_id": "L1",
    "stadium_name": "Volkswagen Arena",
    "stadium_capacity": 28917
  }
},
{
  "_id": 69633,
  "full_name": "Christian Eriksen",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 100000000
  },
  "club": {
    "name": "VfL Wolfsburg",
    "competition_id": "L1",
    "stadium_name": "Volkswagen Arena",
    "stadium_capacity": 28917
  }
},
{
  "_id": 656681,
  "full_name": "Victor Boniface",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "SV Werder Bremen",
    "competition_id": "L1",
    "stadium_name": "Weserstadion",
    "stadium_capacity": 41800
  }
},
{
  "_id": 302215,
  "full_name": "Naby Keïta",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 65000000
  },
  "club": {
    "name": "SV Werder Bremen",
    "competition_id": "L1",
    "stadium_name": "Weserstadion",
    "stadium_capacity": 41800
  }
},
{
  "_id": 82009,
  "full_name": "Kevin Volland",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "1.FC Union Berlin",
    "competition_id": "L1",
    "stadium_name": "Stadion An der Alten Försterei",
    "stadium_capacity": 22012
  }
},
{
  "_id": 238055,
  "full_name": "Rafa Silva",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Beşiktaş Jimnastik Kulübü",
    "competition_id": "TR1",
    "stadium_name": "Beşiktaş Park",
    "stadium_capacity": 42684
  }
},
{
  "_id": 291739,
  "full_name": "Milot Rashica",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Beşiktaş Jimnastik Kulübü",
    "competition_id": "TR1",
    "stadium_name": "Beşiktaş Park",
    "stadium_capacity": 42684
  }
},
{
  "_id": 341647,
  "full_name": "Cengiz Ünder",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Beşiktaş Jimnastik Kulübü",
    "competition_id": "TR1",
    "stadium_name": "Beşiktaş Park",
    "stadium_capacity": 42684
  }
},
{
  "_id": 274839,
  "full_name": "Wilfred Ndidi",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Beşiktaş Jimnastik Kulübü",
    "competition_id": "TR1",
    "stadium_name": "Beşiktaş Park",
    "stadium_capacity": 42684
  }
},
{
  "_id": 331726,
  "full_name": "Tammy Abraham",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Beşiktaş Jimnastik Kulübü",
    "competition_id": "TR1",
    "stadium_name": "Beşiktaş Park",
    "stadium_capacity": 42684
  }
},
{
  "_id": 454567,
  "full_name": "Orkun Kökçü",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Beşiktaş Jimnastik Kulübü",
    "competition_id": "TR1",
    "stadium_name": "Beşiktaş Park",
    "stadium_capacity": 42684
  }
},
{
  "_id": 19981,
  "full_name": "Javier Mascherano",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 18944,
  "full_name": "Gerard Piqué",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 26399,
  "full_name": "Sergio Agüero",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 7600,
  "full_name": "Andrés Iniesta",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 7607,
  "full_name": "Xavi",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 65000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 7594,
  "full_name": "Carles Puyol",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 15951,
  "full_name": "Dani Alves",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 36000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 937958,
  "full_name": "Lamine Yamal",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 200000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 962110,
  "full_name": "Pau Cubarsí",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 1018920,
  "full_name": "Marc Bernal",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 705395,
  "full_name": "Gerard Martín",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 646740,
  "full_name": "Gavi",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 90000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 561613,
  "full_name": "Joan García",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 636688,
  "full_name": "Alejandro Balde",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 636695,
  "full_name": "Marc Casadó",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 636703,
  "full_name": "Fermín López",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 100000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 683840,
  "full_name": "Pedri",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 150000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 326330,
  "full_name": "Frenkie de Jong",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 90000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 258923,
  "full_name": "Marcus Rashford",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 85000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 293385,
  "full_name": "Dani Olmo",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 466794,
  "full_name": "Eric García",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 411975,
  "full_name": "Jules Koundé",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 65000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 411295,
  "full_name": "Raphinha",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 90000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 480267,
  "full_name": "Ronald Araujo",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 398184,
  "full_name": "Ferran Torres",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 196948,
  "full_name": "Andreas Christensen",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 44058,
  "full_name": "Wojciech Szczesny",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 74857,
  "full_name": "Marc-André ter Stegen",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 90000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 57229,
  "full_name": "Paulinho",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 38253,
  "full_name": "Robert Lewandowski",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 90000000
  },
  "club": {
    "name": "FC Barcelona",
    "competition_id": "ES1",
    "stadium_name": "Spotify Camp Nou",
    "stadium_capacity": 62657
  }
},
{
  "_id": 21369,
  "full_name": "Arda Turan",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Galatasaray",
    "competition_id": "TR1",
    "stadium_name": "Ali Sami Yen Spor Kompleksi RAMS Park",
    "stadium_capacity": 53978
  }
},
{
  "_id": 541537,
  "full_name": "Barış Alper Yılmaz",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Galatasaray",
    "competition_id": "TR1",
    "stadium_name": "Ali Sami Yen Spor Kompleksi RAMS Park",
    "stadium_capacity": 53978
  }
},
{
  "_id": 318077,
  "full_name": "Lucas Torreira",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Galatasaray",
    "competition_id": "TR1",
    "stadium_name": "Ali Sami Yen Spor Kompleksi RAMS Park",
    "stadium_capacity": 53978
  }
},
{
  "_id": 341429,
  "full_name": "Davinson Sánchez",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Galatasaray",
    "competition_id": "TR1",
    "stadium_name": "Ali Sami Yen Spor Kompleksi RAMS Park",
    "stadium_capacity": 53978
  }
},
{
  "_id": 401923,
  "full_name": "Victor Osimhen",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 120000000
  },
  "club": {
    "name": "Galatasaray",
    "competition_id": "TR1",
    "stadium_name": "Ali Sami Yen Spor Kompleksi RAMS Park",
    "stadium_capacity": 53978
  }
},
{
  "_id": 192565,
  "full_name": "Leroy Sané",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 100000000
  },
  "club": {
    "name": "Galatasaray",
    "competition_id": "TR1",
    "stadium_name": "Ali Sami Yen Spor Kompleksi RAMS Park",
    "stadium_capacity": 53978
  }
},
{
  "_id": 217111,
  "full_name": "Hakim Ziyech",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Galatasaray",
    "competition_id": "TR1",
    "stadium_name": "Ali Sami Yen Spor Kompleksi RAMS Park",
    "stadium_capacity": 53978
  }
},
{
  "_id": 68863,
  "full_name": "Mauro Icardi",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 100000000
  },
  "club": {
    "name": "Galatasaray",
    "competition_id": "TR1",
    "stadium_name": "Ali Sami Yen Spor Kompleksi RAMS Park",
    "stadium_capacity": 53978
  }
},
{
  "_id": 56416,
  "full_name": "Dries Mertens",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "Galatasaray",
    "competition_id": "TR1",
    "stadium_name": "Ali Sami Yen Spor Kompleksi RAMS Park",
    "stadium_capacity": 53978
  }
},
{
  "_id": 922693,
  "full_name": "Archie Gray",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 38000000
  },
  "club": {
    "name": "Tottenham Hotspur",
    "competition_id": "GB1",
    "stadium_name": "Tottenham Hotspur Stadium",
    "stadium_capacity": 62850
  }
},
{
  "_id": 866246,
  "full_name": "Lucas Bergvall",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Tottenham Hotspur",
    "competition_id": "GB1",
    "stadium_name": "Tottenham Hotspur Stadium",
    "stadium_capacity": 62850
  }
},
{
  "_id": 892160,
  "full_name": "Luka Vuskovic",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Tottenham Hotspur",
    "competition_id": "GB1",
    "stadium_name": "Tottenham Hotspur Stadium",
    "stadium_capacity": 62850
  }
},
{
  "_id": 801734,
  "full_name": "Mathys Tel",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Tottenham Hotspur",
    "competition_id": "GB1",
    "stadium_name": "Tottenham Hotspur Stadium",
    "stadium_capacity": 62850
  }
},
{
  "_id": 568693,
  "full_name": "Pape Matar Sarr",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Tottenham Hotspur",
    "competition_id": "GB1",
    "stadium_name": "Tottenham Hotspur Stadium",
    "stadium_capacity": 62850
  }
},
{
  "_id": 553875,
  "full_name": "Pedro Porro",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Tottenham Hotspur",
    "competition_id": "GB1",
    "stadium_name": "Tottenham Hotspur Stadium",
    "stadium_capacity": 62850
  }
},
{
  "_id": 543499,
  "full_name": "Mohammed Kudus",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Tottenham Hotspur",
    "competition_id": "GB1",
    "stadium_name": "Tottenham Hotspur Stadium",
    "stadium_capacity": 62850
  }
},
{
  "_id": 556385,
  "full_name": "Destiny Udogie",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Tottenham Hotspur",
    "competition_id": "GB1",
    "stadium_name": "Tottenham Hotspur Stadium",
    "stadium_capacity": 62850
  }
},
{
  "_id": 557459,
  "full_name": "Micky van de Ven",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 65000000
  },
  "club": {
    "name": "Tottenham Hotspur",
    "competition_id": "GB1",
    "stadium_name": "Tottenham Hotspur Stadium",
    "stadium_capacity": 62850
  }
},
{
  "_id": 286047,
  "full_name": "Guglielmo Vicario",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Tottenham Hotspur",
    "competition_id": "GB1",
    "stadium_name": "Tottenham Hotspur Stadium",
    "stadium_capacity": 62850
  }
},
{
  "_id": 257455,
  "full_name": "João Palhinha",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Tottenham Hotspur",
    "competition_id": "GB1",
    "stadium_name": "Tottenham Hotspur Stadium",
    "stadium_capacity": 62850
  }
},
{
  "_id": 294057,
  "full_name": "James Maddison",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Tottenham Hotspur",
    "competition_id": "GB1",
    "stadium_name": "Tottenham Hotspur Stadium",
    "stadium_capacity": 62850
  }
},
{
  "_id": 258889,
  "full_name": "Dominic Solanke",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Tottenham Hotspur",
    "competition_id": "GB1",
    "stadium_name": "Tottenham Hotspur Stadium",
    "stadium_capacity": 62850
  }
},
{
  "_id": 410425,
  "full_name": "Yves Bissouma",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Tottenham Hotspur",
    "competition_id": "GB1",
    "stadium_name": "Tottenham Hotspur Stadium",
    "stadium_capacity": 62850
  }
},
{
  "_id": 354362,
  "full_name": "Rodrigo Bentancur",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Tottenham Hotspur",
    "competition_id": "GB1",
    "stadium_name": "Tottenham Hotspur Stadium",
    "stadium_capacity": 62850
  }
},
{
  "_id": 483348,
  "full_name": "Djed Spence",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "Tottenham Hotspur",
    "competition_id": "GB1",
    "stadium_name": "Tottenham Hotspur Stadium",
    "stadium_capacity": 62850
  }
},
{
  "_id": 487969,
  "full_name": "Randal Kolo Muani",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "Tottenham Hotspur",
    "competition_id": "GB1",
    "stadium_name": "Tottenham Hotspur Stadium",
    "stadium_capacity": 62850
  }
},
{
  "_id": 431755,
  "full_name": "Dejan Kulusevski",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Tottenham Hotspur",
    "competition_id": "GB1",
    "stadium_name": "Tottenham Hotspur Stadium",
    "stadium_capacity": 62850
  }
},
{
  "_id": 488362,
  "full_name": "Conor Gallagher",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Tottenham Hotspur",
    "competition_id": "GB1",
    "stadium_name": "Tottenham Hotspur Stadium",
    "stadium_capacity": 62850
  }
},
{
  "_id": 378710,
  "full_name": "Richarlison",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 65000000
  },
  "club": {
    "name": "Tottenham Hotspur",
    "competition_id": "GB1",
    "stadium_name": "Tottenham Hotspur Stadium",
    "stadium_capacity": 62850
  }
},
{
  "_id": 355915,
  "full_name": "Cristian Romero",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 65000000
  },
  "club": {
    "name": "Tottenham Hotspur",
    "competition_id": "GB1",
    "stadium_name": "Tottenham Hotspur Stadium",
    "stadium_capacity": 62850
  }
},
{
  "_id": 470607,
  "full_name": "Brennan Johnson",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Tottenham Hotspur",
    "competition_id": "GB1",
    "stadium_name": "Tottenham Hotspur Stadium",
    "stadium_capacity": 62850
  }
},
{
  "_id": 77760,
  "full_name": "Victor Wanyama",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Tottenham Hotspur",
    "competition_id": "GB1",
    "stadium_name": "Tottenham Hotspur Stadium",
    "stadium_capacity": 62850
  }
},
{
  "_id": 724520,
  "full_name": "Abde Ezzalzouli",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Real Betis Balompié",
    "competition_id": "ES1",
    "stadium_name": "La Cartuja",
    "stadium_capacity": 71374
  }
},
{
  "_id": 602105,
  "full_name": "Antony",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 75000000
  },
  "club": {
    "name": "Real Betis Balompié",
    "competition_id": "ES1",
    "stadium_name": "La Cartuja",
    "stadium_capacity": 71374
  }
},
{
  "_id": 336869,
  "full_name": "Marc Roca",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Real Betis Balompié",
    "competition_id": "ES1",
    "stadium_name": "La Cartuja",
    "stadium_capacity": 71374
  }
},
{
  "_id": 348795,
  "full_name": "Giovani Lo Celso",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Real Betis Balompié",
    "competition_id": "ES1",
    "stadium_name": "La Cartuja",
    "stadium_capacity": 71374
  }
},
{
  "_id": 357885,
  "full_name": "Pablo Fornals",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Real Betis Balompié",
    "competition_id": "ES1",
    "stadium_name": "La Cartuja",
    "stadium_capacity": 71374
  }
},
{
  "_id": 191217,
  "full_name": "Héctor Bellerín",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Real Betis Balompié",
    "competition_id": "ES1",
    "stadium_name": "La Cartuja",
    "stadium_capacity": 71374
  }
},
{
  "_id": 203496,
  "full_name": "Nabil Fekir",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Real Betis Balompié",
    "competition_id": "ES1",
    "stadium_name": "La Cartuja",
    "stadium_capacity": 71374
  }
},
{
  "_id": 85288,
  "full_name": "Isco",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 90000000
  },
  "club": {
    "name": "Real Betis Balompié",
    "competition_id": "ES1",
    "stadium_name": "La Cartuja",
    "stadium_capacity": 71374
  }
},
{
  "_id": 41384,
  "full_name": "Marko Arnautovic",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Red Star Belgrade",
    "competition_id": "SER1",
    "stadium_name": "Rajko Mitić",
    "stadium_capacity": 49167
  }
},
{
  "_id": 9828,
  "full_name": "Ricardo Carvalho",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "AS Monaco",
    "competition_id": "FR1",
    "stadium_name": "Stade Louis-II",
    "stadium_capacity": 18525
  }
},
{
  "_id": 8806,
  "full_name": "Cesc Fàbregas",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "AS Monaco",
    "competition_id": "FR1",
    "stadium_name": "Stade Louis-II",
    "stadium_capacity": 18525
  }
},
{
  "_id": 918969,
  "full_name": "Lamine Camara",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "AS Monaco",
    "competition_id": "FR1",
    "stadium_name": "Stade Louis-II",
    "stadium_capacity": 18525
  }
},
{
  "_id": 745200,
  "full_name": "Maghnes Akliouche",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "AS Monaco",
    "competition_id": "FR1",
    "stadium_name": "Stade Louis-II",
    "stadium_capacity": 18525
  }
},
{
  "_id": 543382,
  "full_name": "Mohamed Camara",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "AS Monaco",
    "competition_id": "FR1",
    "stadium_name": "Stade Louis-II",
    "stadium_capacity": 18525
  }
},
{
  "_id": 565821,
  "full_name": "Mika Biereth",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "AS Monaco",
    "competition_id": "FR1",
    "stadium_name": "Stade Louis-II",
    "stadium_capacity": 18525
  }
},
{
  "_id": 263918,
  "full_name": "Aleksandr Golovin",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "AS Monaco",
    "competition_id": "FR1",
    "stadium_name": "Stade Louis-II",
    "stadium_capacity": 18525
  }
},
{
  "_id": 334526,
  "full_name": "Denis Zakaria",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "AS Monaco",
    "competition_id": "FR1",
    "stadium_name": "Stade Louis-II",
    "stadium_capacity": 18525
  }
},
{
  "_id": 228948,
  "full_name": "Thilo Kehrer",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "AS Monaco",
    "competition_id": "FR1",
    "stadium_name": "Stade Louis-II",
    "stadium_capacity": 18525
  }
},
{
  "_id": 466810,
  "full_name": "Ansu Fati",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "AS Monaco",
    "competition_id": "FR1",
    "stadium_name": "Stade Louis-II",
    "stadium_capacity": 18525
  }
},
{
  "_id": 503770,
  "full_name": "Folarin Balogun",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "AS Monaco",
    "competition_id": "FR1",
    "stadium_name": "Stade Louis-II",
    "stadium_capacity": 18525
  }
},
{
  "_id": 146854,
  "full_name": "Wissam Ben Yedder",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "AS Monaco",
    "competition_id": "FR1",
    "stadium_name": "Stade Louis-II",
    "stadium_capacity": 18525
  }
},
{
  "_id": 175722,
  "full_name": "Eric Dier",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "AS Monaco",
    "competition_id": "FR1",
    "stadium_name": "Stade Louis-II",
    "stadium_capacity": 18525
  }
},
{
  "_id": 122153,
  "full_name": "Paul Pogba",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 100000000
  },
  "club": {
    "name": "AS Monaco",
    "competition_id": "FR1",
    "stadium_name": "Stade Louis-II",
    "stadium_capacity": 18525
  }
},
{
  "_id": 166237,
  "full_name": "Leandro Paredes",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Club Atlético Boca Juniors",
    "competition_id": "ARG1",
    "stadium_name": "Alberto J. Armando",
    "stadium_capacity": 54000
  }
},
{
  "_id": 48280,
  "full_name": "Edinson Cavani",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Club Atlético Boca Juniors",
    "competition_id": "ARG1",
    "stadium_name": "Alberto J. Armando",
    "stadium_capacity": 54000
  }
},
{
  "_id": 99343,
  "full_name": "Ander Herrera",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Club Atlético Boca Juniors",
    "competition_id": "ARG1",
    "stadium_name": "Alberto J. Armando",
    "stadium_capacity": 54000
  }
},
{
  "_id": 467720,
  "full_name": "Youssoufa Moukoko",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "FC Copenhagen",
    "competition_id": "DK1",
    "stadium_name": "Parken - connected by 3",
    "stadium_capacity": 38065
  }
},
{
  "_id": 167850,
  "full_name": "Memphis Depay",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Sport Club Corinthians Paulista",
    "competition_id": "BRA1",
    "stadium_name": "Neo Química Arena",
    "stadium_capacity": 49205
  }
},
{
  "_id": 141660,
  "full_name": "Jesse Lingard",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Sport Club Corinthians Paulista",
    "competition_id": "BRA1",
    "stadium_name": "Neo Química Arena",
    "stadium_capacity": 49205
  }
},
{
  "_id": 4360,
  "full_name": "Arjen Robben",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "FC Groningen",
    "competition_id": "NL1",
    "stadium_name": "Euroborg",
    "stadium_capacity": 22550
  }
},
{
  "_id": 54781,
  "full_name": "Nicolás Otamendi",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Club Atlético River Plate",
    "competition_id": "ARG1",
    "stadium_name": "Mâs Monumental",
    "stadium_capacity": 85018
  }
},
{
  "_id": 362842,
  "full_name": "Arthur Melo",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Grêmio Foot-Ball Porto Alegrense",
    "competition_id": "BRA1",
    "stadium_name": "Arena do Grêmio",
    "stadium_capacity": 60540
  }
},
{
  "_id": 52769,
  "full_name": "Willian",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Grêmio Foot-Ball Porto Alegrense",
    "competition_id": "BRA1",
    "stadium_name": "Arena do Grêmio",
    "stadium_capacity": 60540
  }
},
{
  "_id": 68290,
  "full_name": "Neymar",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 180000000
  },
  "club": {
    "name": "Santos Futebol Clube",
    "competition_id": "BRA1",
    "stadium_name": "Estádio Urbano Caldeira",
    "stadium_capacity": 16068
  }
},
{
  "_id": 58205,
  "full_name": "André Schürrle",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "FK Spartak Moskva",
    "competition_id": "RU1",
    "stadium_name": "Lukoil Arena",
    "stadium_capacity": 44571
  }
},
{
  "_id": 4380,
  "full_name": "Robin van Persie",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 47500000
  },
  "club": {
    "name": "Feyenoord Rotterdam",
    "competition_id": "NL1",
    "stadium_name": "Stadion Feyenoord \"De Kuip\"",
    "stadium_capacity": 47500
  }
},
{
  "_id": 134425,
  "full_name": "Raheem Sterling",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 160000000
  },
  "club": {
    "name": "Feyenoord Rotterdam",
    "competition_id": "NL1",
    "stadium_name": "Stadion Feyenoord \"De Kuip\"",
    "stadium_capacity": 47500
  }
},
{
  "_id": 926694,
  "full_name": "Arthur Vermeeren",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Olympique Marseille",
    "competition_id": "FR1",
    "stadium_name": "Orange Vélodrome",
    "stadium_capacity": 67394
  }
},
{
  "_id": 890719,
  "full_name": "Ethan Nwaneri",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Olympique Marseille",
    "competition_id": "FR1",
    "stadium_name": "Orange Vélodrome",
    "stadium_capacity": 67394
  }
},
{
  "_id": 532826,
  "full_name": "Mason Greenwood",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Olympique Marseille",
    "competition_id": "FR1",
    "stadium_name": "Orange Vélodrome",
    "stadium_capacity": 67394
  }
},
{
  "_id": 653610,
  "full_name": "Igor Paixão",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Olympique Marseille",
    "competition_id": "FR1",
    "stadium_name": "Orange Vélodrome",
    "stadium_capacity": 67394
  }
},
{
  "_id": 418659,
  "full_name": "Amine Gouiri",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Olympique Marseille",
    "competition_id": "FR1",
    "stadium_name": "Orange Vélodrome",
    "stadium_capacity": 67394
  }
},
{
  "_id": 361914,
  "full_name": "Nayef Aguerd",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 38000000
  },
  "club": {
    "name": "Olympique Marseille",
    "competition_id": "FR1",
    "stadium_name": "Orange Vélodrome",
    "stadium_capacity": 67394
  }
},
{
  "_id": 372711,
  "full_name": "Amine Harit",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Olympique Marseille",
    "competition_id": "FR1",
    "stadium_name": "Orange Vélodrome",
    "stadium_capacity": 67394
  }
},
{
  "_id": 420213,
  "full_name": "Quinten Timber",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Olympique Marseille",
    "competition_id": "FR1",
    "stadium_name": "Orange Vélodrome",
    "stadium_capacity": 67394
  }
},
{
  "_id": 353366,
  "full_name": "Benjamin Pavard",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Olympique Marseille",
    "competition_id": "FR1",
    "stadium_name": "Orange Vélodrome",
    "stadium_capacity": 67394
  }
},
{
  "_id": 182913,
  "full_name": "Adrien Rabiot",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Olympique Marseille",
    "competition_id": "FR1",
    "stadium_name": "Orange Vélodrome",
    "stadium_capacity": 67394
  }
},
{
  "_id": 181778,
  "full_name": "Emerson",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Olympique Marseille",
    "competition_id": "FR1",
    "stadium_name": "Orange Vélodrome",
    "stadium_capacity": 67394
  }
},
{
  "_id": 167799,
  "full_name": "Pierre-Emile Højbjerg",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Olympique Marseille",
    "competition_id": "FR1",
    "stadium_name": "Orange Vélodrome",
    "stadium_capacity": 67394
  }
},
{
  "_id": 127189,
  "full_name": "Geoffrey Kondogbia",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Olympique Marseille",
    "competition_id": "FR1",
    "stadium_name": "Orange Vélodrome",
    "stadium_capacity": 67394
  }
},
{
  "_id": 58864,
  "full_name": "Pierre-Emerick Aubameyang",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 75000000
  },
  "club": {
    "name": "Olympique Marseille",
    "competition_id": "FR1",
    "stadium_name": "Orange Vélodrome",
    "stadium_capacity": 67394
  }
},
{
  "_id": 19104,
  "full_name": "Giuseppe Rossi",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Genoa CFC",
    "competition_id": "IT1",
    "stadium_name": "Luigi Ferraris",
    "stadium_capacity": 34901
  }
},
{
  "_id": 207877,
  "full_name": "Ruslan Malinovskyi",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Genoa CFC",
    "competition_id": "IT1",
    "stadium_name": "Luigi Ferraris",
    "stadium_capacity": 34901
  }
},
{
  "_id": 45146,
  "full_name": "Mario Balotelli",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "Genoa CFC",
    "competition_id": "IT1",
    "stadium_name": "Luigi Ferraris",
    "stadium_capacity": 34901
  }
},
{
  "_id": 5588,
  "full_name": "Michael Essien",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 38000000
  },
  "club": {
    "name": "Panathinaikos Athlitikos Omilos",
    "competition_id": "GR1",
    "stadium_name": "Apostolos Nikolaidis",
    "stadium_capacity": 15000
  }
},
{
  "_id": 258027,
  "full_name": "Renato Sanches",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Panathinaikos Athlitikos Omilos",
    "competition_id": "GR1",
    "stadium_name": "Apostolos Nikolaidis",
    "stadium_capacity": 15000
  }
},
{
  "_id": 1004301,
  "full_name": "Jérémy Jacquet",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Stade Rennais FC",
    "competition_id": "FR1",
    "stadium_name": "Roazhon Park",
    "stadium_capacity": 29778
  }
},
{
  "_id": 461607,
  "full_name": "Estéban Lepaul",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Stade Rennais FC",
    "competition_id": "FR1",
    "stadium_name": "Roazhon Park",
    "stadium_capacity": 29778
  }
},
{
  "_id": 182893,
  "full_name": "Seko Fofana",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "Stade Rennais FC",
    "competition_id": "FR1",
    "stadium_name": "Roazhon Park",
    "stadium_capacity": 29778
  }
},
{
  "_id": 3163,
  "full_name": "Frank Lampard",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 26267,
  "full_name": "Fernandinho",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 743591,
  "full_name": "Savinho",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 763079,
  "full_name": "Abdukodir Khusanov",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 701057,
  "full_name": "Rico Lewis",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 743413,
  "full_name": "Nico O'Reilly",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 583255,
  "full_name": "Antoine Semenyo",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 578391,
  "full_name": "Rayan Aït-Nouri",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 566799,
  "full_name": "James Trafford",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 601883,
  "full_name": "Matheus Nunes",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 607223,
  "full_name": "Rayan Cherki",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 90000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 661207,
  "full_name": "Oscar Bobb",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 238223,
  "full_name": "Ederson",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 315858,
  "full_name": "Gianluigi Donnarumma",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 65000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 351749,
  "full_name": "Kalvin Phillips",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 258004,
  "full_name": "Rúben Dias",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 284730,
  "full_name": "Manuel Akanji",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 241641,
  "full_name": "Bernardo Silva",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 100000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 392757,
  "full_name": "Marc Guéhi",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 418560,
  "full_name": "Erling Haaland",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 200000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 475959,
  "full_name": "Josko Gvardiol",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 486049,
  "full_name": "Jérémy Doku",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 75000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 460939,
  "full_name": "Tijjani Reijnders",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 406635,
  "full_name": "Phil Foden",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 150000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 357565,
  "full_name": "Rodri",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 130000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 445939,
  "full_name": "Omar Marmoush",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 75000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 466805,
  "full_name": "Nico González",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 186590,
  "full_name": "John Stones",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 177476,
  "full_name": "Nathan Aké",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 42000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 53622,
  "full_name": "İlkay Gündoğan",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 51471,
  "full_name": "Mateo Kovacic",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Manchester City",
    "competition_id": "GB1",
    "stadium_name": "Etihad Stadium",
    "stadium_capacity": 61000
  }
},
{
  "_id": 727089,
  "full_name": "Noah Sadiki",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Sunderland AFC",
    "competition_id": "GB1",
    "stadium_name": "Stadium of Light",
    "stadium_capacity": 48707
  }
},
{
  "_id": 876631,
  "full_name": "Habib Diarra",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Sunderland AFC",
    "competition_id": "GB1",
    "stadium_name": "Stadium of Light",
    "stadium_capacity": 48707
  }
},
{
  "_id": 658536,
  "full_name": "Simon Adingra",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Sunderland AFC",
    "competition_id": "GB1",
    "stadium_name": "Stadium of Light",
    "stadium_capacity": 48707
  }
},
{
  "_id": 473169,
  "full_name": "Brian Brobbey",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Sunderland AFC",
    "competition_id": "GB1",
    "stadium_name": "Stadium of Light",
    "stadium_capacity": 48707
  }
},
{
  "_id": 111455,
  "full_name": "Granit Xhaka",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Sunderland AFC",
    "competition_id": "GB1",
    "stadium_name": "Stadium of Light",
    "stadium_capacity": 48707
  }
},
{
  "_id": 670103,
  "full_name": "Andreas Schjelderup",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "SL Benfica",
    "competition_id": "PO1",
    "stadium_name": "Estádio da Luz",
    "stadium_capacity": 68100
  }
},
{
  "_id": 650568,
  "full_name": "António Silva",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "SL Benfica",
    "competition_id": "PO1",
    "stadium_name": "Estádio da Luz",
    "stadium_capacity": 68100
  }
},
{
  "_id": 324503,
  "full_name": "Vangelis Pavlidis",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "SL Benfica",
    "competition_id": "PO1",
    "stadium_name": "Estádio da Luz",
    "stadium_capacity": 68100
  }
},
{
  "_id": 504087,
  "full_name": "Tomás Araújo",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "SL Benfica",
    "competition_id": "PO1",
    "stadium_name": "Estádio da Luz",
    "stadium_capacity": 68100
  }
},
{
  "_id": 85148,
  "full_name": "Julian Draxler",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "SL Benfica",
    "competition_id": "PO1",
    "stadium_name": "Estádio da Luz",
    "stadium_capacity": 68100
  }
},
{
  "_id": 157495,
  "full_name": "Benjamin Mendy",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Pogon Szczecin",
    "competition_id": "PL1",
    "stadium_name": "Stadion Miejski im. Floriana Krygiera",
    "stadium_capacity": 21163
  }
},
{
  "_id": 476352,
  "full_name": "Renan Lodi",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Clube Atlético Mineiro",
    "competition_id": "BRA1",
    "stadium_name": "Arena MRV",
    "stadium_capacity": 44892
  }
},
{
  "_id": 935231,
  "full_name": "Víctor Muñoz",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "CA Osasuna",
    "competition_id": "ES1",
    "stadium_name": "El Sadar",
    "stadium_capacity": 23576
  }
},
{
  "_id": 1138758,
  "full_name": "Geovany Quenda",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Sporting CP",
    "competition_id": "PO1",
    "stadium_name": "Estádio José Alvalade",
    "stadium_capacity": 52095
  }
},
{
  "_id": 974982,
  "full_name": "Ousmane Diomande",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Sporting CP",
    "competition_id": "PO1",
    "stadium_name": "Estádio José Alvalade",
    "stadium_capacity": 52095
  }
},
{
  "_id": 549006,
  "full_name": "Gonçalo Inácio",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Sporting CP",
    "competition_id": "PO1",
    "stadium_name": "Estádio José Alvalade",
    "stadium_capacity": 52095
  }
},
{
  "_id": 548193,
  "full_name": "Zeno Debast",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Sporting CP",
    "competition_id": "PO1",
    "stadium_name": "Estádio José Alvalade",
    "stadium_capacity": 52095
  }
},
{
  "_id": 572675,
  "full_name": "Maxi Araújo",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Sporting CP",
    "competition_id": "PO1",
    "stadium_name": "Estádio José Alvalade",
    "stadium_capacity": 52095
  }
},
{
  "_id": 412669,
  "full_name": "Francisco Trincão",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Sporting CP",
    "competition_id": "PO1",
    "stadium_name": "Estádio José Alvalade",
    "stadium_capacity": 52095
  }
},
{
  "_id": 461496,
  "full_name": "Morten Hjulmand",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Sporting CP",
    "competition_id": "PO1",
    "stadium_name": "Estádio José Alvalade",
    "stadium_capacity": 52095
  }
},
{
  "_id": 424784,
  "full_name": "Luis Suárez",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Sporting CP",
    "competition_id": "PO1",
    "stadium_name": "Estádio José Alvalade",
    "stadium_capacity": 52095
  }
},
{
  "_id": 426620,
  "full_name": "Pedro Gonçalves",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 38000000
  },
  "club": {
    "name": "Sporting CP",
    "competition_id": "PO1",
    "stadium_name": "Estádio José Alvalade",
    "stadium_capacity": 52095
  }
},
{
  "_id": 182894,
  "full_name": "Jean-Philippe Gbamin",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "FC Metz",
    "competition_id": "FR1",
    "stadium_name": "Stade Saint-Symphorien",
    "stadium_capacity": 28786
  }
},
{
  "_id": 15956,
  "full_name": "Jesús Navas",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Sevilla FC",
    "competition_id": "ES1",
    "stadium_name": "Ramón Sánchez-Pizjuán",
    "stadium_capacity": 43883
  }
},
{
  "_id": 263727,
  "full_name": "Joan Jordán",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Sevilla FC",
    "competition_id": "ES1",
    "stadium_name": "Ramón Sánchez-Pizjuán",
    "stadium_capacity": 43883
  }
},
{
  "_id": 40433,
  "full_name": "Alexis Sánchez",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Sevilla FC",
    "competition_id": "ES1",
    "stadium_name": "Ramón Sánchez-Pizjuán",
    "stadium_capacity": 43883
  }
},
{
  "_id": 57500,
  "full_name": "César Azpilicueta",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Sevilla FC",
    "competition_id": "ES1",
    "stadium_name": "Ramón Sánchez-Pizjuán",
    "stadium_capacity": 43883
  }
},
{
  "_id": 111961,
  "full_name": "Suso",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Sevilla FC",
    "competition_id": "ES1",
    "stadium_name": "Ramón Sánchez-Pizjuán",
    "stadium_capacity": 43883
  }
},
{
  "_id": 90466,
  "full_name": "Gylfi Sigurdsson",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Lyngby Boldklub",
    "competition_id": "DK1",
    "stadium_name": "Lyngby Stadion",
    "stadium_capacity": 10000
  }
},
{
  "_id": 300716,
  "full_name": "Kieran Tierney",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "Celtic FC",
    "competition_id": "SC1",
    "stadium_name": "Celtic Park",
    "stadium_capacity": 60411
  }
},
{
  "_id": 143424,
  "full_name": "Alex Oxlade-Chamberlain",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Celtic FC",
    "competition_id": "SC1",
    "stadium_name": "Celtic Park",
    "stadium_capacity": 60411
  }
},
{
  "_id": 880245,
  "full_name": "Mateus Fernandes",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "West Ham United",
    "competition_id": "GB1",
    "stadium_name": "London Stadium",
    "stadium_capacity": 62500
  }
},
{
  "_id": 605184,
  "full_name": "Jean-Clair Todibo",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "West Ham United",
    "competition_id": "GB1",
    "stadium_name": "London Stadium",
    "stadium_capacity": 62500
  }
},
{
  "_id": 525247,
  "full_name": "Maximilian Kilman",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 38000000
  },
  "club": {
    "name": "West Ham United",
    "competition_id": "GB1",
    "stadium_name": "London Stadium",
    "stadium_capacity": 62500
  }
},
{
  "_id": 283628,
  "full_name": "Tomáš Souček",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "West Ham United",
    "competition_id": "GB1",
    "stadium_name": "London Stadium",
    "stadium_capacity": 62500
  }
},
{
  "_id": 314875,
  "full_name": "Jarrod Bowen",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "West Ham United",
    "competition_id": "GB1",
    "stadium_name": "London Stadium",
    "stadium_capacity": 62500
  }
},
{
  "_id": 386047,
  "full_name": "Axel Disasi",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 42000000
  },
  "club": {
    "name": "West Ham United",
    "competition_id": "GB1",
    "stadium_name": "London Stadium",
    "stadium_capacity": 62500
  }
},
{
  "_id": 474701,
  "full_name": "Crysencio Summerville",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "West Ham United",
    "competition_id": "GB1",
    "stadium_name": "London Stadium",
    "stadium_capacity": 62500
  }
},
{
  "_id": 444523,
  "full_name": "Lucas Paquetá",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 65000000
  },
  "club": {
    "name": "West Ham United",
    "competition_id": "GB1",
    "stadium_name": "London Stadium",
    "stadium_capacity": 62500
  }
},
{
  "_id": 401356,
  "full_name": "Edson Álvarez",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "West Ham United",
    "competition_id": "GB1",
    "stadium_name": "London Stadium",
    "stadium_capacity": 62500
  }
},
{
  "_id": 477758,
  "full_name": "Aaron Wan-Bissaka",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "West Ham United",
    "competition_id": "GB1",
    "stadium_name": "London Stadium",
    "stadium_capacity": 62500
  }
},
{
  "_id": 181579,
  "full_name": "James Ward-Prowse",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 38000000
  },
  "club": {
    "name": "West Ham United",
    "competition_id": "GB1",
    "stadium_name": "London Stadium",
    "stadium_capacity": 62500
  }
},
{
  "_id": 204103,
  "full_name": "Adama Traoré",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "West Ham United",
    "competition_id": "GB1",
    "stadium_name": "London Stadium",
    "stadium_capacity": 62500
  }
},
{
  "_id": 123682,
  "full_name": "Callum Wilson",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "West Ham United",
    "competition_id": "GB1",
    "stadium_name": "London Stadium",
    "stadium_capacity": 62500
  }
},
{
  "_id": 26485,
  "full_name": "Jérôme Boateng",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "US Salernitana 1919",
    "competition_id": "IT1",
    "stadium_name": "Arechi",
    "stadium_capacity": 29739
  }
},
{
  "_id": 22068,
  "full_name": "Franck Ribéry",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "US Salernitana 1919",
    "competition_id": "IT1",
    "stadium_name": "Arechi",
    "stadium_capacity": 29739
  }
},
{
  "_id": 104752,
  "full_name": "Konstantinos Manolas",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "US Salernitana 1919",
    "competition_id": "IT1",
    "stadium_name": "Arechi",
    "stadium_capacity": 29739
  }
},
{
  "_id": 702869,
  "full_name": "Ismael Saibari",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "PSV Eindhoven",
    "competition_id": "NL1",
    "stadium_name": "Philips Stadion",
    "stadium_capacity": 35000
  }
},
{
  "_id": 627207,
  "full_name": "Ricardo Pepi",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "PSV Eindhoven",
    "competition_id": "NL1",
    "stadium_name": "Philips Stadion",
    "stadium_capacity": 35000
  }
},
{
  "_id": 347900,
  "full_name": "Jerdy Schouten",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "PSV Eindhoven",
    "competition_id": "NL1",
    "stadium_name": "Philips Stadion",
    "stadium_capacity": 35000
  }
},
{
  "_id": 408574,
  "full_name": "Joey Veerman",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "PSV Eindhoven",
    "competition_id": "NL1",
    "stadium_name": "Philips Stadion",
    "stadium_capacity": 35000
  }
},
{
  "_id": 361104,
  "full_name": "Sergiño Dest",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "PSV Eindhoven",
    "competition_id": "NL1",
    "stadium_name": "Philips Stadion",
    "stadium_capacity": 35000
  }
},
{
  "_id": 167329,
  "full_name": "Alassane Pléa",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 38000000
  },
  "club": {
    "name": "PSV Eindhoven",
    "competition_id": "NL1",
    "stadium_name": "Philips Stadion",
    "stadium_capacity": 35000
  }
},
{
  "_id": 42460,
  "full_name": "Ivan Perišić",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "PSV Eindhoven",
    "competition_id": "NL1",
    "stadium_name": "Philips Stadion",
    "stadium_capacity": 35000
  }
},
{
  "_id": 10,
  "full_name": "Miroslav Klose",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Società Sportiva Lazio S.p.A.",
    "competition_id": "IT1",
    "stadium_name": "Olimpico di Roma",
    "stadium_capacity": 70634
  }
},
{
  "_id": 525704,
  "full_name": "Nicolò Rovella",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Società Sportiva Lazio S.p.A.",
    "competition_id": "IT1",
    "stadium_name": "Olimpico di Roma",
    "stadium_capacity": 70634
  }
},
{
  "_id": 618341,
  "full_name": "Mario Gila",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Società Sportiva Lazio S.p.A.",
    "competition_id": "IT1",
    "stadium_name": "Olimpico di Roma",
    "stadium_capacity": 70634
  }
},
{
  "_id": 283735,
  "full_name": "Mattia Zaccagni",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Società Sportiva Lazio S.p.A.",
    "competition_id": "IT1",
    "stadium_name": "Olimpico di Roma",
    "stadium_capacity": 70634
  }
},
{
  "_id": 465830,
  "full_name": "Mattéo Guendouzi",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Società Sportiva Lazio S.p.A.",
    "competition_id": "IT1",
    "stadium_name": "Olimpico di Roma",
    "stadium_capacity": 70634
  }
},
{
  "_id": 197747,
  "full_name": "Alessio Romagnoli",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Società Sportiva Lazio S.p.A.",
    "competition_id": "IT1",
    "stadium_name": "Olimpico di Roma",
    "stadium_capacity": 70634
  }
},
{
  "_id": 128220,
  "full_name": "Luis Alberto",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Società Sportiva Lazio S.p.A.",
    "competition_id": "IT1",
    "stadium_name": "Olimpico di Roma",
    "stadium_capacity": 70634
  }
},
{
  "_id": 65278,
  "full_name": "Pedro",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Società Sportiva Lazio S.p.A.",
    "competition_id": "IT1",
    "stadium_name": "Olimpico di Roma",
    "stadium_capacity": 70634
  }
},
{
  "_id": 306024,
  "full_name": "Dominic Calvert-Lewin",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Leeds United",
    "competition_id": "GB1",
    "stadium_name": "Elland Road",
    "stadium_capacity": 37890
  }
},
{
  "_id": 393323,
  "full_name": "Brenden Aaronson",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Leeds United",
    "competition_id": "GB1",
    "stadium_name": "Elland Road",
    "stadium_capacity": 37890
  }
},
{
  "_id": 392771,
  "full_name": "Ethan Ampadu",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Leeds United",
    "competition_id": "GB1",
    "stadium_name": "Elland Road",
    "stadium_capacity": 37890
  }
},
{
  "_id": 131505,
  "full_name": "Rodrigo",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Leeds United",
    "competition_id": "GB1",
    "stadium_name": "Elland Road",
    "stadium_capacity": 37890
  }
},
{
  "_id": 253677,
  "full_name": "Tyrone Mings",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "Aston Villa",
    "competition_id": "GB1",
    "stadium_name": "Villa Park",
    "stadium_capacity": 43205
  }
},
{
  "_id": 249565,
  "full_name": "Youri Tielemans",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Aston Villa",
    "competition_id": "GB1",
    "stadium_name": "Villa Park",
    "stadium_capacity": 43205
  }
},
{
  "_id": 324358,
  "full_name": "Ollie Watkins",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 65000000
  },
  "club": {
    "name": "Aston Villa",
    "competition_id": "GB1",
    "stadium_name": "Villa Park",
    "stadium_capacity": 43205
  }
},
{
  "_id": 321247,
  "full_name": "Emiliano Buendía",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Aston Villa",
    "competition_id": "GB1",
    "stadium_name": "Villa Park",
    "stadium_capacity": 43205
  }
},
{
  "_id": 399776,
  "full_name": "Pau Torres",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Aston Villa",
    "competition_id": "GB1",
    "stadium_name": "Villa Park",
    "stadium_capacity": 43205
  }
},
{
  "_id": 503743,
  "full_name": "Morgan Rogers",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 90000000
  },
  "club": {
    "name": "Aston Villa",
    "competition_id": "GB1",
    "stadium_name": "Villa Park",
    "stadium_capacity": 43205
  }
},
{
  "_id": 381362,
  "full_name": "Wesley Moraes",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Aston Villa",
    "competition_id": "GB1",
    "stadium_name": "Villa Park",
    "stadium_capacity": 43205
  }
},
{
  "_id": 401173,
  "full_name": "Jadon Sancho",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 130000000
  },
  "club": {
    "name": "Aston Villa",
    "competition_id": "GB1",
    "stadium_name": "Villa Park",
    "stadium_capacity": 43205
  }
},
{
  "_id": 413403,
  "full_name": "Ezri Konsa",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Aston Villa",
    "competition_id": "GB1",
    "stadium_name": "Villa Park",
    "stadium_capacity": 43205
  }
},
{
  "_id": 394327,
  "full_name": "Boubacar Kamara",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Aston Villa",
    "competition_id": "GB1",
    "stadium_name": "Villa Park",
    "stadium_capacity": 43205
  }
},
{
  "_id": 485706,
  "full_name": "Amadou Onana",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Aston Villa",
    "competition_id": "GB1",
    "stadium_name": "Villa Park",
    "stadium_capacity": 43205
  }
},
{
  "_id": 485585,
  "full_name": "Ian Maatsen",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Aston Villa",
    "competition_id": "GB1",
    "stadium_name": "Villa Park",
    "stadium_capacity": 43205
  }
},
{
  "_id": 193116,
  "full_name": "John McGinn",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "Aston Villa",
    "competition_id": "GB1",
    "stadium_name": "Villa Park",
    "stadium_capacity": 43205
  }
},
{
  "_id": 184573,
  "full_name": "Victor Lindelöf",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Aston Villa",
    "competition_id": "GB1",
    "stadium_name": "Villa Park",
    "stadium_capacity": 43205
  }
},
{
  "_id": 131978,
  "full_name": "Ross Barkley",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Aston Villa",
    "competition_id": "GB1",
    "stadium_name": "Villa Park",
    "stadium_capacity": 43205
  }
},
{
  "_id": 126664,
  "full_name": "Lucas Digne",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Aston Villa",
    "competition_id": "GB1",
    "stadium_name": "Villa Park",
    "stadium_capacity": 43205
  }
},
{
  "_id": 111873,
  "full_name": "Emiliano Martínez",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Aston Villa",
    "competition_id": "GB1",
    "stadium_name": "Villa Park",
    "stadium_capacity": 43205
  }
},
{
  "_id": 392085,
  "full_name": "Nicolò Zaniolo",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Udinese Calcio",
    "competition_id": "IT1",
    "stadium_name": "Bluenergy Stadium",
    "stadium_capacity": 25144
  }
},
{
  "_id": 35564,
  "full_name": "Fernando Llorente",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Udinese Calcio",
    "competition_id": "IT1",
    "stadium_name": "Bluenergy Stadium",
    "stadium_capacity": 25144
  }
},
{
  "_id": 293200,
  "full_name": "Nikola Vlašić",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Torino FC",
    "competition_id": "IT1",
    "stadium_name": "Olimpico Grande Torino",
    "stadium_capacity": 28177
  }
},
{
  "_id": 73794,
  "full_name": "Duván Zapata",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Torino FC",
    "competition_id": "IT1",
    "stadium_name": "Olimpico Grande Torino",
    "stadium_capacity": 28177
  }
},
{
  "_id": 4673,
  "full_name": "Wesley Sneijder",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "OGC Nice",
    "competition_id": "FR1",
    "stadium_name": "Allianz Riviera",
    "stadium_capacity": 36178
  }
},
{
  "_id": 659542,
  "full_name": "Elye Wahi",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "OGC Nice",
    "competition_id": "FR1",
    "stadium_name": "Allianz Riviera",
    "stadium_capacity": 36178
  }
},
{
  "_id": 450936,
  "full_name": "Tanguy Ndombélé",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 65000000
  },
  "club": {
    "name": "OGC Nice",
    "competition_id": "FR1",
    "stadium_name": "Allianz Riviera",
    "stadium_capacity": 36178
  }
},
{
  "_id": 971570,
  "full_name": "Endrick",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Real Madrid",
    "competition_id": "ES1",
    "stadium_name": "Santiago Bernabéu",
    "stadium_capacity": 83186
  }
},
{
  "_id": 935245,
  "full_name": "Raúl Asencio",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Real Madrid",
    "competition_id": "ES1",
    "stadium_name": "Santiago Bernabéu",
    "stadium_capacity": 83186
  }
},
{
  "_id": 1057316,
  "full_name": "Franco Mastantuono",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Real Madrid",
    "competition_id": "ES1",
    "stadium_name": "Santiago Bernabéu",
    "stadium_capacity": 83186
  }
},
{
  "_id": 935230,
  "full_name": "Gonzalo García",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Real Madrid",
    "competition_id": "ES1",
    "stadium_name": "Santiago Bernabéu",
    "stadium_capacity": 83186
  }
},
{
  "_id": 861410,
  "full_name": "Arda Güler",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 90000000
  },
  "club": {
    "name": "Real Madrid",
    "competition_id": "ES1",
    "stadium_name": "Santiago Bernabéu",
    "stadium_capacity": 83186
  }
},
{
  "_id": 811778,
  "full_name": "Álvaro Carreras",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Real Madrid",
    "competition_id": "ES1",
    "stadium_name": "Santiago Bernabéu",
    "stadium_capacity": 83186
  }
},
{
  "_id": 890290,
  "full_name": "Dean Huijsen",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Real Madrid",
    "competition_id": "ES1",
    "stadium_name": "Santiago Bernabéu",
    "stadium_capacity": 83186
  }
},
{
  "_id": 581678,
  "full_name": "Jude Bellingham",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 180000000
  },
  "club": {
    "name": "Real Madrid",
    "competition_id": "ES1",
    "stadium_name": "Santiago Bernabéu",
    "stadium_capacity": 83186
  }
},
{
  "_id": 640428,
  "full_name": "Eduardo Camavinga",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 100000000
  },
  "club": {
    "name": "Real Madrid",
    "competition_id": "ES1",
    "stadium_name": "Santiago Bernabéu",
    "stadium_capacity": 83186
  }
},
{
  "_id": 314678,
  "full_name": "Brahim Díaz",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Real Madrid",
    "competition_id": "ES1",
    "stadium_name": "Santiago Bernabéu",
    "stadium_capacity": 83186
  }
},
{
  "_id": 314353,
  "full_name": "Trent Alexander-Arnold",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 110000000
  },
  "club": {
    "name": "Real Madrid",
    "competition_id": "ES1",
    "stadium_name": "Santiago Bernabéu",
    "stadium_capacity": 83186
  }
},
{
  "_id": 342229,
  "full_name": "Kylian Mbappé",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 200000000
  },
  "club": {
    "name": "Real Madrid",
    "competition_id": "ES1",
    "stadium_name": "Santiago Bernabéu",
    "stadium_capacity": 83186
  }
},
{
  "_id": 319745,
  "full_name": "Dani Ceballos",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Real Madrid",
    "competition_id": "ES1",
    "stadium_name": "Santiago Bernabéu",
    "stadium_capacity": 83186
  }
},
{
  "_id": 291417,
  "full_name": "Ferland Mendy",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Real Madrid",
    "competition_id": "ES1",
    "stadium_name": "Santiago Bernabéu",
    "stadium_capacity": 83186
  }
},
{
  "_id": 412363,
  "full_name": "Rodrygo",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 110000000
  },
  "club": {
    "name": "Real Madrid",
    "competition_id": "ES1",
    "stadium_name": "Santiago Bernabéu",
    "stadium_capacity": 83186
  }
},
{
  "_id": 413112,
  "full_name": "Aurélien Tchouaméni",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 100000000
  },
  "club": {
    "name": "Real Madrid",
    "competition_id": "ES1",
    "stadium_name": "Santiago Bernabéu",
    "stadium_capacity": 83186
  }
},
{
  "_id": 371998,
  "full_name": "Vinicius Junior",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 200000000
  },
  "club": {
    "name": "Real Madrid",
    "competition_id": "ES1",
    "stadium_name": "Santiago Bernabéu",
    "stadium_capacity": 83186
  }
},
{
  "_id": 369081,
  "full_name": "Federico Valverde",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 130000000
  },
  "club": {
    "name": "Real Madrid",
    "competition_id": "ES1",
    "stadium_name": "Santiago Bernabéu",
    "stadium_capacity": 83186
  }
},
{
  "_id": 401530,
  "full_name": "Éder Militão",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Real Madrid",
    "competition_id": "ES1",
    "stadium_name": "Santiago Bernabéu",
    "stadium_capacity": 83186
  }
},
{
  "_id": 138927,
  "full_name": "Daniel Carvajal",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Real Madrid",
    "competition_id": "ES1",
    "stadium_name": "Santiago Bernabéu",
    "stadium_capacity": 83186
  }
},
{
  "_id": 86202,
  "full_name": "Antonio Rüdiger",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Real Madrid",
    "competition_id": "ES1",
    "stadium_name": "Santiago Bernabéu",
    "stadium_capacity": 83186
  }
},
{
  "_id": 50202,
  "full_name": "Eden Hazard",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 150000000
  },
  "club": {
    "name": "Real Madrid",
    "competition_id": "ES1",
    "stadium_name": "Santiago Bernabéu",
    "stadium_capacity": 83186
  }
},
{
  "_id": 39381,
  "full_name": "Gareth Bale",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 90000000
  },
  "club": {
    "name": "Real Madrid",
    "competition_id": "ES1",
    "stadium_name": "Santiago Bernabéu",
    "stadium_capacity": 83186
  }
},
{
  "_id": 31909,
  "full_name": "Toni Kroos",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "Real Madrid",
    "competition_id": "ES1",
    "stadium_name": "Santiago Bernabéu",
    "stadium_capacity": 83186
  }
},
{
  "_id": 59016,
  "full_name": "David Alaba",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 65000000
  },
  "club": {
    "name": "Real Madrid",
    "competition_id": "ES1",
    "stadium_name": "Santiago Bernabéu",
    "stadium_capacity": 83186
  }
},
{
  "_id": 108390,
  "full_name": "Thibaut Courtois",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 75000000
  },
  "club": {
    "name": "Real Madrid",
    "competition_id": "ES1",
    "stadium_name": "Santiago Bernabéu",
    "stadium_capacity": 83186
  }
},
{
  "_id": 351816,
  "full_name": "Ismaël Bennacer",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "GNK Dinamo Zagreb",
    "competition_id": "KR1",
    "stadium_name": "Maksimir",
    "stadium_capacity": 35123
  }
},
{
  "_id": 305947,
  "full_name": "Albert Gudmundsson",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "ACF Fiorentina",
    "competition_id": "IT1",
    "stadium_name": "Artemio Franchi",
    "stadium_capacity": 43147
  }
},
{
  "_id": 273132,
  "full_name": "Robin Gosens",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "ACF Fiorentina",
    "competition_id": "IT1",
    "stadium_name": "Artemio Franchi",
    "stadium_capacity": 43147
  }
},
{
  "_id": 432090,
  "full_name": "Nicolò Fagioli",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "ACF Fiorentina",
    "competition_id": "IT1",
    "stadium_name": "Artemio Franchi",
    "stadium_capacity": 43147
  }
},
{
  "_id": 364135,
  "full_name": "Moise Kean",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "ACF Fiorentina",
    "competition_id": "IT1",
    "stadium_name": "Artemio Franchi",
    "stadium_capacity": 43147
  }
},
{
  "_id": 59377,
  "full_name": "David de Gea",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "ACF Fiorentina",
    "competition_id": "IT1",
    "stadium_name": "Artemio Franchi",
    "stadium_capacity": 43147
  }
},
{
  "_id": 28396,
  "full_name": "Edin Dzeko",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "ACF Fiorentina",
    "competition_id": "IT1",
    "stadium_name": "Artemio Franchi",
    "stadium_capacity": 43147
  }
},
{
  "_id": 187587,
  "full_name": "Ante Rebić",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "HNK Hajduk Split",
    "competition_id": "KR1",
    "stadium_name": "Poljud",
    "stadium_capacity": 34183
  }
},
{
  "_id": 32467,
  "full_name": "Ivan Rakitic",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "HNK Hajduk Split",
    "competition_id": "KR1",
    "stadium_name": "Poljud",
    "stadium_capacity": 34183
  }
},
{
  "_id": 234509,
  "full_name": "André Onana",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Trabzonspor",
    "competition_id": "TR1",
    "stadium_name": "Papara Park",
    "stadium_capacity": 41000
  }
},
{
  "_id": 107010,
  "full_name": "Stefan Savic",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Trabzonspor",
    "competition_id": "TR1",
    "stadium_name": "Papara Park",
    "stadium_capacity": 41000
  }
},
{
  "_id": 38593,
  "full_name": "Marek Hamsik",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Trabzonspor",
    "competition_id": "TR1",
    "stadium_name": "Papara Park",
    "stadium_capacity": 41000
  }
},
{
  "_id": 5817,
  "full_name": "Andrea Pirlo",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 36000000
  },
  "club": {
    "name": "Juventus FC",
    "competition_id": "IT1",
    "stadium_name": "Allianz Stadium",
    "stadium_capacity": 41507
  }
},
{
  "_id": 5023,
  "full_name": "Gianluigi Buffon",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Juventus FC",
    "competition_id": "IT1",
    "stadium_name": "Allianz Stadium",
    "stadium_capacity": 41507
  }
},
{
  "_id": 4276,
  "full_name": "Carlos Tevez",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Juventus FC",
    "competition_id": "IT1",
    "stadium_name": "Allianz Stadium",
    "stadium_capacity": 41507
  }
},
{
  "_id": 845654,
  "full_name": "Kenan Yıldız",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 75000000
  },
  "club": {
    "name": "Juventus FC",
    "competition_id": "IT1",
    "stadium_name": "Allianz Stadium",
    "stadium_capacity": 41507
  }
},
{
  "_id": 533738,
  "full_name": "Jonathan David",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Juventus FC",
    "competition_id": "IT1",
    "stadium_name": "Allianz Stadium",
    "stadium_capacity": 41507
  }
},
{
  "_id": 585949,
  "full_name": "Pierre Kalulu",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Juventus FC",
    "competition_id": "IT1",
    "stadium_name": "Allianz Stadium",
    "stadium_capacity": 41507
  }
},
{
  "_id": 516716,
  "full_name": "Bremer",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Juventus FC",
    "competition_id": "IT1",
    "stadium_name": "Allianz Stadium",
    "stadium_capacity": 41507
  }
},
{
  "_id": 332697,
  "full_name": "Weston McKennie",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Juventus FC",
    "competition_id": "IT1",
    "stadium_name": "Allianz Stadium",
    "stadium_capacity": 41507
  }
},
{
  "_id": 265088,
  "full_name": "Manuel Locatelli",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Juventus FC",
    "competition_id": "IT1",
    "stadium_name": "Allianz Stadium",
    "stadium_capacity": 41507
  }
},
{
  "_id": 459658,
  "full_name": "Andrea Cambiaso",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Juventus FC",
    "competition_id": "IT1",
    "stadium_name": "Allianz Stadium",
    "stadium_capacity": 41507
  }
},
{
  "_id": 487474,
  "full_name": "Francisco Conceição",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 36000000
  },
  "club": {
    "name": "Juventus FC",
    "competition_id": "IT1",
    "stadium_name": "Allianz Stadium",
    "stadium_capacity": 41507
  }
},
{
  "_id": 357498,
  "full_name": "Dušan Vlahović",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 85000000
  },
  "club": {
    "name": "Juventus FC",
    "competition_id": "IT1",
    "stadium_name": "Allianz Stadium",
    "stadium_capacity": 41507
  }
},
{
  "_id": 486031,
  "full_name": "Nico González",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Juventus FC",
    "competition_id": "IT1",
    "stadium_name": "Allianz Stadium",
    "stadium_capacity": 41507
  }
},
{
  "_id": 463618,
  "full_name": "Khéphren Thuram",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Juventus FC",
    "competition_id": "IT1",
    "stadium_name": "Allianz Stadium",
    "stadium_capacity": 41507
  }
},
{
  "_id": 368887,
  "full_name": "Loïs Openda",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Juventus FC",
    "competition_id": "IT1",
    "stadium_name": "Allianz Stadium",
    "stadium_capacity": 41507
  }
},
{
  "_id": 360518,
  "full_name": "Teun Koopmeiners",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Juventus FC",
    "competition_id": "IT1",
    "stadium_name": "Allianz Stadium",
    "stadium_capacity": 41507
  }
},
{
  "_id": 191891,
  "full_name": "Arkadiusz Milik",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Juventus FC",
    "competition_id": "IT1",
    "stadium_name": "Allianz Stadium",
    "stadium_capacity": 41507
  }
},
{
  "_id": 161011,
  "full_name": "Filip Kostić",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Juventus FC",
    "competition_id": "IT1",
    "stadium_name": "Allianz Stadium",
    "stadium_capacity": 41507
  }
},
{
  "_id": 39153,
  "full_name": "Gonzalo Higuaín",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 75000000
  },
  "club": {
    "name": "Juventus FC",
    "competition_id": "IT1",
    "stadium_name": "Allianz Stadium",
    "stadium_capacity": 41507
  }
},
{
  "_id": 33923,
  "full_name": "Blaise Matuidi",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Juventus FC",
    "competition_id": "IT1",
    "stadium_name": "Allianz Stadium",
    "stadium_capacity": 41507
  }
},
{
  "_id": 1397,
  "full_name": "Michael Owen",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Stoke City",
    "competition_id": "GB1",
    "stadium_name": "bet365 Stadium",
    "stadium_capacity": 30089
  }
},
{
  "_id": 1067904,
  "full_name": "Bazoumana Touré",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "TSG 1899 Hoffenheim",
    "competition_id": "L1",
    "stadium_name": "PreZero Arena",
    "stadium_capacity": 30150
  }
},
{
  "_id": 667457,
  "full_name": "Leon Avdullahu",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "TSG 1899 Hoffenheim",
    "competition_id": "L1",
    "stadium_name": "PreZero Arena",
    "stadium_capacity": 30150
  }
},
{
  "_id": 524290,
  "full_name": "Fisnik Asllani",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "TSG 1899 Hoffenheim",
    "competition_id": "L1",
    "stadium_name": "PreZero Arena",
    "stadium_capacity": 30150
  }
},
{
  "_id": 361260,
  "full_name": "Ozan Kabak",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "TSG 1899 Hoffenheim",
    "competition_id": "L1",
    "stadium_name": "PreZero Arena",
    "stadium_capacity": 30150
  }
},
{
  "_id": 46580,
  "full_name": "Andrej Kramaric",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 38000000
  },
  "club": {
    "name": "TSG 1899 Hoffenheim",
    "competition_id": "L1",
    "stadium_name": "PreZero Arena",
    "stadium_capacity": 30150
  }
},
{
  "_id": 808509,
  "full_name": "Danilo",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "S. A. F. Botafogo",
    "competition_id": "BRA1",
    "stadium_name": "Estádio Olímpico Nilton Santos",
    "stadium_capacity": 46931
  }
},
{
  "_id": 227081,
  "full_name": "Joaquín Correa",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 38000000
  },
  "club": {
    "name": "S. A. F. Botafogo",
    "competition_id": "BRA1",
    "stadium_name": "Estádio Olímpico Nilton Santos",
    "stadium_capacity": 46931
  }
},
{
  "_id": 255755,
  "full_name": "Alex Telles",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "S. A. F. Botafogo",
    "competition_id": "BRA1",
    "stadium_name": "Estádio Olímpico Nilton Santos",
    "stadium_capacity": 46931
  }
},
{
  "_id": 126422,
  "full_name": "Allan",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "S. A. F. Botafogo",
    "competition_id": "BRA1",
    "stadium_name": "Estádio Olímpico Nilton Santos",
    "stadium_capacity": 46931
  }
},
{
  "_id": 735570,
  "full_name": "João Gomes",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Wolverhampton Wanderers",
    "competition_id": "GB1",
    "stadium_name": "Molineux Stadium",
    "stadium_capacity": 31750
  }
},
{
  "_id": 429983,
  "full_name": "Jørgen Strand Larsen",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Wolverhampton Wanderers",
    "competition_id": "GB1",
    "stadium_name": "Molineux Stadium",
    "stadium_capacity": 31750
  }
},
{
  "_id": 74230,
  "full_name": "Pablo Sarabia",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Wolverhampton Wanderers",
    "competition_id": "GB1",
    "stadium_name": "Molineux Stadium",
    "stadium_capacity": 31750
  }
},
{
  "_id": 44779,
  "full_name": "Diego Costa",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Wolverhampton Wanderers",
    "competition_id": "GB1",
    "stadium_name": "Molineux Stadium",
    "stadium_capacity": 31750
  }
},
{
  "_id": 3139,
  "full_name": "David Beckham",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Paris Saint-Germain",
    "competition_id": "FR1",
    "stadium_name": "Parc des Princes",
    "stadium_capacity": 48583
  }
},
{
  "_id": 1185888,
  "full_name": "Ibrahim Mbaye",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Paris Saint-Germain",
    "competition_id": "FR1",
    "stadium_name": "Parc des Princes",
    "stadium_capacity": 48583
  }
},
{
  "_id": 872171,
  "full_name": "Lucas Beraldo",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Paris Saint-Germain",
    "competition_id": "FR1",
    "stadium_name": "Parc des Princes",
    "stadium_capacity": 48583
  }
},
{
  "_id": 810092,
  "full_name": "Warren Zaïre-Emery",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "Paris Saint-Germain",
    "competition_id": "FR1",
    "stadium_name": "Parc des Princes",
    "stadium_capacity": 48583
  }
},
{
  "_id": 708265,
  "full_name": "Bradley Barcola",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Paris Saint-Germain",
    "competition_id": "FR1",
    "stadium_name": "Parc des Princes",
    "stadium_capacity": 48583
  }
},
{
  "_id": 903693,
  "full_name": "Senny Mayulu",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Paris Saint-Germain",
    "competition_id": "FR1",
    "stadium_name": "Parc des Princes",
    "stadium_capacity": 48583
  }
},
{
  "_id": 914562,
  "full_name": "Désiré Doué",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 120000000
  },
  "club": {
    "name": "Paris Saint-Germain",
    "competition_id": "FR1",
    "stadium_name": "Parc des Princes",
    "stadium_capacity": 48583
  }
},
{
  "_id": 659089,
  "full_name": "Ilya Zabarnyi",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Paris Saint-Germain",
    "competition_id": "FR1",
    "stadium_name": "Parc des Princes",
    "stadium_capacity": 48583
  }
},
{
  "_id": 557149,
  "full_name": "Kang-in Lee",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Paris Saint-Germain",
    "competition_id": "FR1",
    "stadium_name": "Parc des Princes",
    "stadium_capacity": 48583
  }
},
{
  "_id": 661171,
  "full_name": "Willian Pacho",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "Paris Saint-Germain",
    "competition_id": "FR1",
    "stadium_name": "Parc des Princes",
    "stadium_capacity": 48583
  }
},
{
  "_id": 616341,
  "full_name": "Nuno Mendes",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "Paris Saint-Germain",
    "competition_id": "FR1",
    "stadium_name": "Parc des Princes",
    "stadium_capacity": 48583
  }
},
{
  "_id": 550550,
  "full_name": "Gonçalo Ramos",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Paris Saint-Germain",
    "competition_id": "FR1",
    "stadium_name": "Parc des Princes",
    "stadium_capacity": 48583
  }
},
{
  "_id": 670681,
  "full_name": "João Neves",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 140000000
  },
  "club": {
    "name": "Paris Saint-Germain",
    "competition_id": "FR1",
    "stadium_name": "Parc des Princes",
    "stadium_capacity": 48583
  }
},
{
  "_id": 318470,
  "full_name": "Matvey Safonov",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Paris Saint-Germain",
    "competition_id": "FR1",
    "stadium_name": "Parc des Princes",
    "stadium_capacity": 48583
  }
},
{
  "_id": 288230,
  "full_name": "Ousmane Dembélé",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 120000000
  },
  "club": {
    "name": "Paris Saint-Germain",
    "competition_id": "FR1",
    "stadium_name": "Parc des Princes",
    "stadium_capacity": 48583
  }
},
{
  "_id": 282041,
  "full_name": "Presnel Kimpembe",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Paris Saint-Germain",
    "competition_id": "FR1",
    "stadium_name": "Parc des Princes",
    "stadium_capacity": 48583
  }
},
{
  "_id": 281963,
  "full_name": "Lucas Hernández",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Paris Saint-Germain",
    "competition_id": "FR1",
    "stadium_name": "Parc des Princes",
    "stadium_capacity": 48583
  }
},
{
  "_id": 350219,
  "full_name": "Fabián Ruiz",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Paris Saint-Germain",
    "competition_id": "FR1",
    "stadium_name": "Parc des Princes",
    "stadium_capacity": 48583
  }
},
{
  "_id": 463600,
  "full_name": "Lucas Chevalier",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Paris Saint-Germain",
    "competition_id": "FR1",
    "stadium_name": "Parc des Princes",
    "stadium_capacity": 48583
  }
},
{
  "_id": 487469,
  "full_name": "Vitinha",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 140000000
  },
  "club": {
    "name": "Paris Saint-Germain",
    "competition_id": "FR1",
    "stadium_name": "Parc des Princes",
    "stadium_capacity": 48583
  }
},
{
  "_id": 502670,
  "full_name": "Khvicha Kvaratskhelia",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 140000000
  },
  "club": {
    "name": "Paris Saint-Germain",
    "competition_id": "FR1",
    "stadium_name": "Parc des Princes",
    "stadium_capacity": 48583
  }
},
{
  "_id": 398073,
  "full_name": "Achraf Hakimi",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "Paris Saint-Germain",
    "competition_id": "FR1",
    "stadium_name": "Parc des Princes",
    "stadium_capacity": 48583
  }
},
{
  "_id": 181767,
  "full_name": "Marquinhos",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 75000000
  },
  "club": {
    "name": "Paris Saint-Germain",
    "competition_id": "FR1",
    "stadium_name": "Parc des Princes",
    "stadium_capacity": 48583
  }
},
{
  "_id": 102558,
  "full_name": "Marco Verratti",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 75000000
  },
  "club": {
    "name": "Paris Saint-Germain",
    "competition_id": "FR1",
    "stadium_name": "Parc des Princes",
    "stadium_capacity": 48583
  }
},
{
  "_id": 50570,
  "full_name": "Ezequiel Lavezzi",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Paris Saint-Germain",
    "competition_id": "FR1",
    "stadium_name": "Parc des Princes",
    "stadium_capacity": 48583
  }
},
{
  "_id": 85314,
  "full_name": "Oscar",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "São Paulo Futebol Clube",
    "competition_id": "BRA1",
    "stadium_name": "MorumBIS",
    "stadium_capacity": 72039
  }
},
{
  "_id": 77100,
  "full_name": "Lucas Moura",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "São Paulo Futebol Clube",
    "competition_id": "BRA1",
    "stadium_name": "MorumBIS",
    "stadium_capacity": 72039
  }
},
{
  "_id": 748804,
  "full_name": "Mika Godts",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Ajax Amsterdam",
    "competition_id": "NL1",
    "stadium_name": "Johan Cruijff ArenA",
    "stadium_capacity": 55885
  }
},
{
  "_id": 228645,
  "full_name": "Wout Weghorst",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Ajax Amsterdam",
    "competition_id": "NL1",
    "stadium_name": "Johan Cruijff ArenA",
    "stadium_capacity": 55885
  }
},
{
  "_id": 331560,
  "full_name": "Takehiro Tomiyasu",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Ajax Amsterdam",
    "competition_id": "NL1",
    "stadium_name": "Johan Cruijff ArenA",
    "stadium_capacity": 55885
  }
},
{
  "_id": 203853,
  "full_name": "Oleksandr Zinchenko",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 42000000
  },
  "club": {
    "name": "Ajax Amsterdam",
    "competition_id": "NL1",
    "stadium_name": "Johan Cruijff ArenA",
    "stadium_capacity": 55885
  }
},
{
  "_id": 694928,
  "full_name": "Samuel Lino",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Clube de Regatas do Flamengo",
    "competition_id": "BRA1",
    "stadium_name": "Estádio Jornalista Mário Filho",
    "stadium_capacity": 82238
  }
},
{
  "_id": 321239,
  "full_name": "Everton",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Clube de Regatas do Flamengo",
    "competition_id": "BRA1",
    "stadium_name": "Estádio Jornalista Mário Filho",
    "stadium_capacity": 82238
  }
},
{
  "_id": 476344,
  "full_name": "Emerson Royal",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Clube de Regatas do Flamengo",
    "competition_id": "BRA1",
    "stadium_name": "Estádio Jornalista Mário Filho",
    "stadium_capacity": 82238
  }
},
{
  "_id": 148928,
  "full_name": "Saúl Ñíguez",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 90000000
  },
  "club": {
    "name": "Clube de Regatas do Flamengo",
    "competition_id": "BRA1",
    "stadium_name": "Estádio Jornalista Mário Filho",
    "stadium_capacity": 82238
  }
},
{
  "_id": 79960,
  "full_name": "Alex Sandro",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Clube de Regatas do Flamengo",
    "competition_id": "BRA1",
    "stadium_name": "Estádio Jornalista Mário Filho",
    "stadium_capacity": 82238
  }
},
{
  "_id": 102017,
  "full_name": "Jorginho",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 65000000
  },
  "club": {
    "name": "Clube de Regatas do Flamengo",
    "competition_id": "BRA1",
    "stadium_name": "Estádio Jornalista Mário Filho",
    "stadium_capacity": 82238
  }
},
{
  "_id": 938729,
  "full_name": "Mikel Jauregizar",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Athletic Bilbao",
    "competition_id": "ES1",
    "stadium_name": "San Mamés",
    "stadium_capacity": 53289
  }
},
{
  "_id": 709187,
  "full_name": "Nico Williams",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Athletic Bilbao",
    "competition_id": "ES1",
    "stadium_name": "San Mamés",
    "stadium_capacity": 53289
  }
},
{
  "_id": 524000,
  "full_name": "Dani Vivian",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Athletic Bilbao",
    "competition_id": "ES1",
    "stadium_name": "San Mamés",
    "stadium_capacity": 53289
  }
},
{
  "_id": 571020,
  "full_name": "Oihan Sancet",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Athletic Bilbao",
    "competition_id": "ES1",
    "stadium_name": "San Mamés",
    "stadium_capacity": 53289
  }
},
{
  "_id": 255508,
  "full_name": "Iñaki Williams",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Athletic Bilbao",
    "competition_id": "ES1",
    "stadium_name": "San Mamés",
    "stadium_capacity": 53289
  }
},
{
  "_id": 255488,
  "full_name": "Yeray Álvarez",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Athletic Bilbao",
    "competition_id": "ES1",
    "stadium_name": "San Mamés",
    "stadium_capacity": 53289
  }
},
{
  "_id": 262396,
  "full_name": "Unai Simón",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Athletic Bilbao",
    "competition_id": "ES1",
    "stadium_name": "San Mamés",
    "stadium_capacity": 53289
  }
},
{
  "_id": 176553,
  "full_name": "Aymeric Laporte",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 75000000
  },
  "club": {
    "name": "Athletic Bilbao",
    "competition_id": "ES1",
    "stadium_name": "San Mamés",
    "stadium_capacity": 53289
  }
},
{
  "_id": 3924,
  "full_name": "Didier Drogba",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Chelsea FC",
    "competition_id": "GB1",
    "stadium_name": "Stamford Bridge",
    "stadium_capacity": 41631
  }
},
{
  "_id": 3160,
  "full_name": "John Terry",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Chelsea FC",
    "competition_id": "GB1",
    "stadium_name": "Stamford Bridge",
    "stadium_capacity": 41631
  }
},
{
  "_id": 1056993,
  "full_name": "Estêvão",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "Chelsea FC",
    "competition_id": "GB1",
    "stadium_name": "Stamford Bridge",
    "stadium_capacity": 41631
  }
},
{
  "_id": 811779,
  "full_name": "Alejandro Garnacho",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Chelsea FC",
    "competition_id": "GB1",
    "stadium_name": "Stamford Bridge",
    "stadium_capacity": 41631
  }
},
{
  "_id": 904802,
  "full_name": "Jorrel Hato",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Chelsea FC",
    "competition_id": "GB1",
    "stadium_name": "Stamford Bridge",
    "stadium_capacity": 41631
  }
},
{
  "_id": 743600,
  "full_name": "Andrey Santos",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Chelsea FC",
    "competition_id": "GB1",
    "stadium_name": "Stamford Bridge",
    "stadium_capacity": 41631
  }
},
{
  "_id": 628451,
  "full_name": "Roméo Lavia",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Chelsea FC",
    "competition_id": "GB1",
    "stadium_name": "Stamford Bridge",
    "stadium_capacity": 41631
  }
},
{
  "_id": 670882,
  "full_name": "Jamie Gittens",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Chelsea FC",
    "competition_id": "GB1",
    "stadium_name": "Stamford Bridge",
    "stadium_capacity": 41631
  }
},
{
  "_id": 687626,
  "full_name": "Moisés Caicedo",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 110000000
  },
  "club": {
    "name": "Chelsea FC",
    "competition_id": "GB1",
    "stadium_name": "Stamford Bridge",
    "stadium_capacity": 41631
  }
},
{
  "_id": 620322,
  "full_name": "Malo Gusto",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Chelsea FC",
    "competition_id": "GB1",
    "stadium_name": "Stamford Bridge",
    "stadium_capacity": 41631
  }
},
{
  "_id": 648195,
  "full_name": "Enzo Fernández",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 90000000
  },
  "club": {
    "name": "Chelsea FC",
    "competition_id": "GB1",
    "stadium_name": "Stamford Bridge",
    "stadium_capacity": 41631
  }
},
{
  "_id": 610849,
  "full_name": "Liam Delap",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Chelsea FC",
    "competition_id": "GB1",
    "stadium_name": "Stamford Bridge",
    "stadium_capacity": 41631
  }
},
{
  "_id": 614258,
  "full_name": "Levi Colwill",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Chelsea FC",
    "competition_id": "GB1",
    "stadium_name": "Stamford Bridge",
    "stadium_capacity": 41631
  }
},
{
  "_id": 568177,
  "full_name": "Cole Palmer",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 130000000
  },
  "club": {
    "name": "Chelsea FC",
    "competition_id": "GB1",
    "stadium_name": "Stamford Bridge",
    "stadium_capacity": 41631
  }
},
{
  "_id": 537860,
  "full_name": "Mykhaylo Mudryk",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Chelsea FC",
    "competition_id": "GB1",
    "stadium_name": "Stamford Bridge",
    "stadium_capacity": 41631
  }
},
{
  "_id": 626724,
  "full_name": "João Pedro",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "Chelsea FC",
    "competition_id": "GB1",
    "stadium_name": "Stamford Bridge",
    "stadium_capacity": 41631
  }
},
{
  "_id": 346314,
  "full_name": "Trevoh Chalobah",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Chelsea FC",
    "competition_id": "GB1",
    "stadium_name": "Stamford Bridge",
    "stadium_capacity": 41631
  }
},
{
  "_id": 284857,
  "full_name": "Marc Cucurella",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Chelsea FC",
    "competition_id": "GB1",
    "stadium_name": "Stamford Bridge",
    "stadium_capacity": 41631
  }
},
{
  "_id": 487465,
  "full_name": "Pedro Neto",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Chelsea FC",
    "competition_id": "GB1",
    "stadium_name": "Stamford Bridge",
    "stadium_capacity": 41631
  }
},
{
  "_id": 475411,
  "full_name": "Wesley Fofana",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 65000000
  },
  "club": {
    "name": "Chelsea FC",
    "competition_id": "GB1",
    "stadium_name": "Stamford Bridge",
    "stadium_capacity": 41631
  }
},
{
  "_id": 403151,
  "full_name": "Robert Sánchez",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "Chelsea FC",
    "competition_id": "GB1",
    "stadium_name": "Stamford Bridge",
    "stadium_capacity": 41631
  }
},
{
  "_id": 472423,
  "full_name": "Reece James",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Chelsea FC",
    "competition_id": "GB1",
    "stadium_name": "Stamford Bridge",
    "stadium_capacity": 41631
  }
},
{
  "_id": 463603,
  "full_name": "Benoît Badiashile",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Chelsea FC",
    "competition_id": "GB1",
    "stadium_name": "Stamford Bridge",
    "stadium_capacity": 41631
  }
},
{
  "_id": 54170,
  "full_name": "Ramires",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Chelsea FC",
    "competition_id": "GB1",
    "stadium_name": "Stamford Bridge",
    "stadium_capacity": 41631
  }
},
{
  "_id": 900195,
  "full_name": "Kevin",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "FC Shakhtar Donetsk",
    "competition_id": "UKR1",
    "stadium_name": "Arena Lviv",
    "stadium_capacity": 34725
  }
},
{
  "_id": 623325,
  "full_name": "Georgiy Sudakov",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "FC Shakhtar Donetsk",
    "competition_id": "UKR1",
    "stadium_name": "Arena Lviv",
    "stadium_capacity": 34725
  }
},
{
  "_id": 1064871,
  "full_name": "Joaquín Panichelli",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "RC Strasbourg Alsace",
    "competition_id": "FR1",
    "stadium_name": "Stade de la Meinau",
    "stadium_capacity": 32000
  }
},
{
  "_id": 849410,
  "full_name": "Valentín Barco",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "RC Strasbourg Alsace",
    "competition_id": "FR1",
    "stadium_name": "Stade de la Meinau",
    "stadium_capacity": 32000
  }
},
{
  "_id": 540664,
  "full_name": "Dilane Bakwa",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "RC Strasbourg Alsace",
    "competition_id": "FR1",
    "stadium_name": "Stade de la Meinau",
    "stadium_capacity": 32000
  }
},
{
  "_id": 316125,
  "full_name": "Ben Chilwell",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "RC Strasbourg Alsace",
    "competition_id": "FR1",
    "stadium_name": "Stade de la Meinau",
    "stadium_capacity": 32000
  }
},
{
  "_id": 74223,
  "full_name": "Jack Wilshere",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 33000000
  },
  "club": {
    "name": "Aarhus GF",
    "competition_id": "DK1",
    "stadium_name": "Ceres Park Vejlby",
    "stadium_capacity": 12000
  }
},
{
  "_id": 351478,
  "full_name": "Mikel Oyarzabal",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Real Sociedad",
    "competition_id": "ES1",
    "stadium_name": "Anoeta",
    "stadium_capacity": 40000
  }
},
{
  "_id": 280730,
  "full_name": "Álvaro Odriozola",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Real Sociedad",
    "competition_id": "ES1",
    "stadium_name": "Anoeta",
    "stadium_capacity": 40000
  }
},
{
  "_id": 309110,
  "full_name": "Brais Méndez",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Real Sociedad",
    "competition_id": "ES1",
    "stadium_name": "Anoeta",
    "stadium_capacity": 40000
  }
},
{
  "_id": 372246,
  "full_name": "Carlos Soler",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Real Sociedad",
    "competition_id": "ES1",
    "stadium_name": "Anoeta",
    "stadium_capacity": 40000
  }
},
{
  "_id": 405398,
  "full_name": "Takefusa Kubo",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Real Sociedad",
    "competition_id": "ES1",
    "stadium_name": "Anoeta",
    "stadium_capacity": 40000
  }
},
{
  "_id": 355628,
  "full_name": "Igor Zubeldia",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Real Sociedad",
    "competition_id": "ES1",
    "stadium_name": "Anoeta",
    "stadium_capacity": 40000
  }
},
{
  "_id": 225122,
  "full_name": "Gonçalo Guedes",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Real Sociedad",
    "competition_id": "ES1",
    "stadium_name": "Anoeta",
    "stadium_capacity": 40000
  }
},
{
  "_id": 35518,
  "full_name": "David Silva",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Real Sociedad",
    "competition_id": "ES1",
    "stadium_name": "Anoeta",
    "stadium_capacity": 40000
  }
},
{
  "_id": 13091,
  "full_name": "Yaya Touré",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 36500000
  },
  "club": {
    "name": "Olympiakos Syndesmos Filathlon Peiraios",
    "competition_id": "GR1",
    "stadium_name": "Stadio Georgios Karaiskakis",
    "stadium_capacity": 33345
  }
},
{
  "_id": 7520,
  "full_name": "Esteban Cambiasso",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 31000000
  },
  "club": {
    "name": "Olympiakos Syndesmos Filathlon Peiraios",
    "competition_id": "GR1",
    "stadium_name": "Stadio Georgios Karaiskakis",
    "stadium_capacity": 33345
  }
},
{
  "_id": 257448,
  "full_name": "Gelson Martins",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Olympiakos Syndesmos Filathlon Peiraios",
    "competition_id": "GR1",
    "stadium_name": "Stadio Georgios Karaiskakis",
    "stadium_capacity": 33345
  }
},
{
  "_id": 44501,
  "full_name": "Marcelo",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Olympiakos Syndesmos Filathlon Peiraios",
    "competition_id": "GR1",
    "stadium_name": "Stadio Georgios Karaiskakis",
    "stadium_capacity": 33345
  }
},
{
  "_id": 1005649,
  "full_name": "Murillo",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Nottingham Forest",
    "competition_id": "GB1",
    "stadium_name": "The City Ground",
    "stadium_capacity": 30404
  }
},
{
  "_id": 741238,
  "full_name": "Omari Hutchinson",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Nottingham Forest",
    "competition_id": "GB1",
    "stadium_name": "The City Ground",
    "stadium_capacity": 30404
  }
},
{
  "_id": 567576,
  "full_name": "Elliot Anderson",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 75000000
  },
  "club": {
    "name": "Nottingham Forest",
    "competition_id": "GB1",
    "stadium_name": "The City Ground",
    "stadium_capacity": 30404
  }
},
{
  "_id": 295313,
  "full_name": "Taiwo Awoniyi",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Nottingham Forest",
    "competition_id": "GB1",
    "stadium_name": "The City Ground",
    "stadium_capacity": 30404
  }
},
{
  "_id": 365108,
  "full_name": "Dan Ndoye",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Nottingham Forest",
    "competition_id": "GB1",
    "stadium_name": "The City Ground",
    "stadium_capacity": 30404
  }
},
{
  "_id": 429014,
  "full_name": "Morgan Gibbs-White",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Nottingham Forest",
    "competition_id": "GB1",
    "stadium_name": "The City Ground",
    "stadium_capacity": 30404
  }
},
{
  "_id": 413507,
  "full_name": "Nikola Milenković",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Nottingham Forest",
    "competition_id": "GB1",
    "stadium_name": "The City Ground",
    "stadium_capacity": 30404
  }
},
{
  "_id": 447661,
  "full_name": "Douglas Luiz",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Nottingham Forest",
    "competition_id": "GB1",
    "stadium_name": "The City Ground",
    "stadium_capacity": 30404
  }
},
{
  "_id": 392768,
  "full_name": "Callum Hudson-Odoi",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Nottingham Forest",
    "competition_id": "GB1",
    "stadium_name": "The City Ground",
    "stadium_capacity": 30404
  }
},
{
  "_id": 375885,
  "full_name": "Ibrahim Sangaré",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Nottingham Forest",
    "competition_id": "GB1",
    "stadium_name": "The City Ground",
    "stadium_capacity": 30404
  }
},
{
  "_id": 156501,
  "full_name": "Felipe",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "Nottingham Forest",
    "competition_id": "GB1",
    "stadium_name": "The City Ground",
    "stadium_capacity": 30404
  }
},
{
  "_id": 7717,
  "full_name": "José Antonio Reyes",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "RCD Espanyol Barcelona",
    "competition_id": "ES1",
    "stadium_name": "RCDE Stadium",
    "stadium_capacity": 37776
  }
},
{
  "_id": 3979,
  "full_name": "Iker Casillas",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "FC Porto",
    "competition_id": "PO1",
    "stadium_name": "Estádio do Dragão",
    "stadium_capacity": 50033
  }
},
{
  "_id": 14132,
  "full_name": "Pepe",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "FC Porto",
    "competition_id": "PO1",
    "stadium_name": "Estádio do Dragão",
    "stadium_capacity": 50033
  }
},
{
  "_id": 926993,
  "full_name": "Victor Froholdt",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "FC Porto",
    "competition_id": "PO1",
    "stadium_name": "Estádio do Dragão",
    "stadium_capacity": 50033
  }
},
{
  "_id": 957653,
  "full_name": "Rodrigo Mora",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "FC Porto",
    "competition_id": "PO1",
    "stadium_name": "Estádio do Dragão",
    "stadium_capacity": 50033
  }
},
{
  "_id": 991268,
  "full_name": "Samu Aghehowa",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "FC Porto",
    "competition_id": "PO1",
    "stadium_name": "Estádio do Dragão",
    "stadium_capacity": 50033
  }
},
{
  "_id": 699704,
  "full_name": "Gabri Veiga",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "FC Porto",
    "competition_id": "PO1",
    "stadium_name": "Estádio do Dragão",
    "stadium_capacity": 50033
  }
},
{
  "_id": 756990,
  "full_name": "Alan Varela",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "FC Porto",
    "competition_id": "PO1",
    "stadium_name": "Estádio do Dragão",
    "stadium_capacity": 50033
  }
},
{
  "_id": 520662,
  "full_name": "Pepê",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "FC Porto",
    "competition_id": "PO1",
    "stadium_name": "Estádio do Dragão",
    "stadium_capacity": 50033
  }
},
{
  "_id": 283130,
  "full_name": "Moussa Marega",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "FC Porto",
    "competition_id": "PO1",
    "stadium_name": "Estádio do Dragão",
    "stadium_capacity": 50033
  }
},
{
  "_id": 357153,
  "full_name": "Diogo Costa",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "FC Porto",
    "competition_id": "PO1",
    "stadium_name": "Estádio do Dragão",
    "stadium_capacity": 50033
  }
},
{
  "_id": 521964,
  "full_name": "Malick Thiaw",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Newcastle United",
    "competition_id": "GB1",
    "stadium_name": "St James' Park",
    "stadium_capacity": 52258
  }
},
{
  "_id": 520624,
  "full_name": "Bruno Guimarães",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 85000000
  },
  "club": {
    "name": "Newcastle United",
    "competition_id": "GB1",
    "stadium_name": "St James' Park",
    "stadium_capacity": 52258
  }
},
{
  "_id": 583189,
  "full_name": "Anthony Elanga",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Newcastle United",
    "competition_id": "GB1",
    "stadium_name": "St James' Park",
    "stadium_capacity": 52258
  }
},
{
  "_id": 670858,
  "full_name": "Lewis Hall",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Newcastle United",
    "competition_id": "GB1",
    "stadium_name": "St James' Park",
    "stadium_capacity": 52258
  }
},
{
  "_id": 333241,
  "full_name": "Joelinton",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 42000000
  },
  "club": {
    "name": "Newcastle United",
    "competition_id": "GB1",
    "stadium_name": "St James' Park",
    "stadium_capacity": 52258
  }
},
{
  "_id": 340329,
  "full_name": "Joe Willock",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 38000000
  },
  "club": {
    "name": "Newcastle United",
    "competition_id": "GB1",
    "stadium_name": "St James' Park",
    "stadium_capacity": 52258
  }
},
{
  "_id": 503733,
  "full_name": "Anthony Gordon",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 65000000
  },
  "club": {
    "name": "Newcastle United",
    "competition_id": "GB1",
    "stadium_name": "St James' Park",
    "stadium_capacity": 52258
  }
},
{
  "_id": 503981,
  "full_name": "Tino Livramento",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Newcastle United",
    "competition_id": "GB1",
    "stadium_name": "St James' Park",
    "stadium_capacity": 52258
  }
},
{
  "_id": 397033,
  "full_name": "Sandro Tonali",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "Newcastle United",
    "competition_id": "GB1",
    "stadium_name": "St James' Park",
    "stadium_capacity": 52258
  }
},
{
  "_id": 455661,
  "full_name": "Nick Woltemade",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Newcastle United",
    "competition_id": "GB1",
    "stadium_name": "St James' Park",
    "stadium_capacity": 52258
  }
},
{
  "_id": 398065,
  "full_name": "Harvey Barnes",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Newcastle United",
    "competition_id": "GB1",
    "stadium_name": "St James' Park",
    "stadium_capacity": 52258
  }
},
{
  "_id": 361093,
  "full_name": "Sven Botman",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Newcastle United",
    "competition_id": "GB1",
    "stadium_name": "St James' Park",
    "stadium_capacity": 52258
  }
},
{
  "_id": 503749,
  "full_name": "Jacob Ramsey",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 42000000
  },
  "club": {
    "name": "Newcastle United",
    "competition_id": "GB1",
    "stadium_name": "St James' Park",
    "stadium_capacity": 52258
  }
},
{
  "_id": 427568,
  "full_name": "Aaron Ramsdale",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Newcastle United",
    "competition_id": "GB1",
    "stadium_name": "St James' Park",
    "stadium_capacity": 52258
  }
},
{
  "_id": 388165,
  "full_name": "Yoane Wissa",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 42000000
  },
  "club": {
    "name": "Newcastle United",
    "competition_id": "GB1",
    "stadium_name": "St James' Park",
    "stadium_capacity": 52258
  }
},
{
  "_id": 95810,
  "full_name": "Kieran Trippier",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Newcastle United",
    "competition_id": "GB1",
    "stadium_name": "St James' Park",
    "stadium_capacity": 52258
  }
},
{
  "_id": 178614,
  "full_name": "Jean Michaël Seri",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {}
},
{
  "_id": 1077175,
  "full_name": "Honest Ahanor",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Atalanta BC",
    "competition_id": "IT1",
    "stadium_name": "New Balance Arena - Bergamo",
    "stadium_capacity": 24950
  }
},
{
  "_id": 571604,
  "full_name": "Giorgio Scalvini",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Atalanta BC",
    "competition_id": "IT1",
    "stadium_name": "New Balance Arena - Bergamo",
    "stadium_capacity": 24950
  }
},
{
  "_id": 607854,
  "full_name": "Éderson",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Atalanta BC",
    "competition_id": "IT1",
    "stadium_name": "New Balance Arena - Bergamo",
    "stadium_capacity": 24950
  }
},
{
  "_id": 644771,
  "full_name": "Odilon Kossounou",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Atalanta BC",
    "competition_id": "IT1",
    "stadium_name": "New Balance Arena - Bergamo",
    "stadium_capacity": 24950
  }
},
{
  "_id": 315867,
  "full_name": "Gianluca Scamacca",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Atalanta BC",
    "competition_id": "IT1",
    "stadium_name": "New Balance Arena - Bergamo",
    "stadium_capacity": 24950
  }
},
{
  "_id": 459763,
  "full_name": "Marco Carnesecchi",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Atalanta BC",
    "competition_id": "IT1",
    "stadium_name": "New Balance Arena - Bergamo",
    "stadium_capacity": 24950
  }
},
{
  "_id": 405885,
  "full_name": "Giacomo Raspadori",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Atalanta BC",
    "competition_id": "IT1",
    "stadium_name": "New Balance Arena - Bergamo",
    "stadium_capacity": 24950
  }
},
{
  "_id": 406040,
  "full_name": "Ademola Lookman",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Atalanta BC",
    "competition_id": "IT1",
    "stadium_name": "New Balance Arena - Bergamo",
    "stadium_capacity": 24950
  }
},
{
  "_id": 435772,
  "full_name": "Charles De Ketelaere",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 38000000
  },
  "club": {
    "name": "Atalanta BC",
    "competition_id": "IT1",
    "stadium_name": "New Balance Arena - Bergamo",
    "stadium_capacity": 24950
  }
},
{
  "_id": 503075,
  "full_name": "Isak Hien",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Atalanta BC",
    "competition_id": "IT1",
    "stadium_name": "New Balance Arena - Bergamo",
    "stadium_capacity": 24950
  }
},
{
  "_id": 743515,
  "full_name": "Robin Risser",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "RC Lens",
    "competition_id": "FR1",
    "stadium_name": "Stade Bollaert-Delelis",
    "stadium_capacity": 38223
  }
},
{
  "_id": 808348,
  "full_name": "Mamadou Sangaré",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "RC Lens",
    "competition_id": "FR1",
    "stadium_name": "Stade Bollaert-Delelis",
    "stadium_capacity": 38223
  }
},
{
  "_id": 184892,
  "full_name": "Florian Thauvin",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "RC Lens",
    "competition_id": "FR1",
    "stadium_name": "Stade Bollaert-Delelis",
    "stadium_capacity": 38223
  }
},
{
  "_id": 46104,
  "full_name": "Stevan Jovetić",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {}
},
{
  "_id": 744149,
  "full_name": "Adam Wharton",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Crystal Palace",
    "competition_id": "GB1",
    "stadium_name": "Selhurst Park",
    "stadium_capacity": 25486
  }
},
{
  "_id": 543387,
  "full_name": "Cheick Doucouré",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Crystal Palace",
    "competition_id": "GB1",
    "stadium_name": "Selhurst Park",
    "stadium_capacity": 25486
  }
},
{
  "_id": 340324,
  "full_name": "Eddie Nketiah",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Crystal Palace",
    "competition_id": "GB1",
    "stadium_name": "Selhurst Park",
    "stadium_capacity": 25486
  }
},
{
  "_id": 420002,
  "full_name": "Jean-Philippe Mateta",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Crystal Palace",
    "competition_id": "GB1",
    "stadium_name": "Selhurst Park",
    "stadium_capacity": 25486
  }
},
{
  "_id": 500689,
  "full_name": "Evann Guessand",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Crystal Palace",
    "competition_id": "GB1",
    "stadium_name": "Selhurst Park",
    "stadium_capacity": 25486
  }
},
{
  "_id": 410225,
  "full_name": "Ismaïla Sarr",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Crystal Palace",
    "competition_id": "GB1",
    "stadium_name": "Selhurst Park",
    "stadium_capacity": 25486
  }
},
{
  "_id": 356141,
  "full_name": "Daichi Kamada",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Crystal Palace",
    "competition_id": "GB1",
    "stadium_name": "Selhurst Park",
    "stadium_capacity": 25486
  }
},
{
  "_id": 434224,
  "full_name": "Maxence Lacroix",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Crystal Palace",
    "competition_id": "GB1",
    "stadium_name": "Selhurst Park",
    "stadium_capacity": 25486
  }
},
{
  "_id": 260827,
  "full_name": "Joachim Andersen",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Fulham FC",
    "competition_id": "GB1",
    "stadium_name": "Craven Cottage",
    "stadium_capacity": 29589
  }
},
{
  "_id": 349701,
  "full_name": "Antonee Robinson",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Fulham FC",
    "competition_id": "GB1",
    "stadium_name": "Craven Cottage",
    "stadium_capacity": 29589
  }
},
{
  "_id": 272622,
  "full_name": "Issa Diop",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Fulham FC",
    "competition_id": "GB1",
    "stadium_name": "Craven Cottage",
    "stadium_capacity": 29589
  }
},
{
  "_id": 242631,
  "full_name": "Alex Iwobi",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "Fulham FC",
    "competition_id": "GB1",
    "stadium_name": "Craven Cottage",
    "stadium_capacity": 29589
  }
},
{
  "_id": 392765,
  "full_name": "Emile Smith Rowe",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Fulham FC",
    "competition_id": "GB1",
    "stadium_name": "Craven Cottage",
    "stadium_capacity": 29589
  }
},
{
  "_id": 392775,
  "full_name": "Ryan Sessegnon",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Fulham FC",
    "competition_id": "GB1",
    "stadium_name": "Craven Cottage",
    "stadium_capacity": 29589
  }
},
{
  "_id": 206040,
  "full_name": "Raúl Jiménez",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Fulham FC",
    "competition_id": "GB1",
    "stadium_name": "Craven Cottage",
    "stadium_capacity": 29589
  }
},
{
  "_id": 72476,
  "full_name": "Bernd Leno",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Fulham FC",
    "competition_id": "GB1",
    "stadium_name": "Craven Cottage",
    "stadium_capacity": 29589
  }
},
{
  "_id": 45184,
  "full_name": "Grzegorz Krychowiak",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Футбольный клуб \"Локомотив\" Москва",
    "competition_id": "RU1",
    "stadium_name": "RZD Arena",
    "stadium_capacity": 27084
  }
},
{
  "_id": 255653,
  "full_name": "Santi Mina",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Celta de Vigo",
    "competition_id": "ES1",
    "stadium_name": "Abanca Balaídos",
    "stadium_capacity": 22803
  }
},
{
  "_id": 112515,
  "full_name": "Marcos Alonso",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Celta de Vigo",
    "competition_id": "ES1",
    "stadium_name": "Abanca Balaídos",
    "stadium_capacity": 22803
  }
},
{
  "_id": 44716,
  "full_name": "Claudio Marchisio",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 31000000
  },
  "club": {
    "name": "AO FK Zenit Sankt-Peterburg",
    "competition_id": "RU1",
    "stadium_name": "Gazprom Arena",
    "stadium_capacity": 63026
  }
},
{
  "_id": 102740,
  "full_name": "Mário Fernandes",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "AO FK Zenit Sankt-Peterburg",
    "competition_id": "RU1",
    "stadium_name": "Gazprom Arena",
    "stadium_capacity": 63026
  }
},
{
  "_id": 37647,
  "full_name": "Dimitri Payet",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Club de Regatas Vasco da Gama",
    "competition_id": "BRA1",
    "stadium_name": "Estádio São Januário",
    "stadium_capacity": 24584
  }
},
{
  "_id": 80444,
  "full_name": "Philippe Coutinho",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 150000000
  },
  "club": {
    "name": "Club de Regatas Vasco da Gama",
    "competition_id": "BRA1",
    "stadium_name": "Estádio São Januário",
    "stadium_capacity": 24584
  }
},
{
  "_id": 3226,
  "full_name": "Nicolas Anelka",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "West Bromwich Albion",
    "competition_id": "GB1",
    "stadium_name": "The Hawthorns",
    "stadium_capacity": 26850
  }
},
{
  "_id": 3332,
  "full_name": "Wayne Rooney",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 65000000
  },
  "club": {
    "name": "Manchester United",
    "competition_id": "GB1",
    "stadium_name": "Old Trafford",
    "stadium_capacity": 74879
  }
},
{
  "_id": 2514,
  "full_name": "Bastian Schweinsteiger",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Manchester United",
    "competition_id": "GB1",
    "stadium_name": "Old Trafford",
    "stadium_capacity": 74879
  }
},
{
  "_id": 16306,
  "full_name": "Casemiro",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "Manchester United",
    "competition_id": "GB1",
    "stadium_name": "Old Trafford",
    "stadium_capacity": 74879
  }
},
{
  "_id": 923831,
  "full_name": "Leny Yoro",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Manchester United",
    "competition_id": "GB1",
    "stadium_name": "Old Trafford",
    "stadium_capacity": 74879
  }
},
{
  "_id": 1078163,
  "full_name": "Ayden Heaven",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Manchester United",
    "competition_id": "GB1",
    "stadium_name": "Old Trafford",
    "stadium_capacity": 74879
  }
},
{
  "_id": 926952,
  "full_name": "Patrick Dorgu",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Manchester United",
    "competition_id": "GB1",
    "stadium_name": "Old Trafford",
    "stadium_capacity": 74879
  }
},
{
  "_id": 820374,
  "full_name": "Kobbie Mainoo",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Manchester United",
    "competition_id": "GB1",
    "stadium_name": "Old Trafford",
    "stadium_capacity": 74879
  }
},
{
  "_id": 536835,
  "full_name": "Amad Diallo",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Manchester United",
    "competition_id": "GB1",
    "stadium_name": "Old Trafford",
    "stadium_capacity": 74879
  }
},
{
  "_id": 517894,
  "full_name": "Matheus Cunha",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 75000000
  },
  "club": {
    "name": "Manchester United",
    "competition_id": "GB1",
    "stadium_name": "Old Trafford",
    "stadium_capacity": 74879
  }
},
{
  "_id": 627442,
  "full_name": "Benjamin Sesko",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 75000000
  },
  "club": {
    "name": "Manchester United",
    "competition_id": "GB1",
    "stadium_name": "Old Trafford",
    "stadium_capacity": 74879
  }
},
{
  "_id": 346483,
  "full_name": "Mason Mount",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 75000000
  },
  "club": {
    "name": "Manchester United",
    "competition_id": "GB1",
    "stadium_name": "Old Trafford",
    "stadium_capacity": 74879
  }
},
{
  "_id": 240306,
  "full_name": "Bruno Fernandes",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 90000000
  },
  "club": {
    "name": "Manchester United",
    "competition_id": "GB1",
    "stadium_name": "Old Trafford",
    "stadium_capacity": 74879
  }
},
{
  "_id": 340456,
  "full_name": "Noussair Mazraoui",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "Manchester United",
    "competition_id": "GB1",
    "stadium_name": "Old Trafford",
    "stadium_capacity": 74879
  }
},
{
  "_id": 326031,
  "full_name": "Matthijs de Ligt",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 75000000
  },
  "club": {
    "name": "Manchester United",
    "competition_id": "GB1",
    "stadium_name": "Old Trafford",
    "stadium_capacity": 74879
  }
},
{
  "_id": 435648,
  "full_name": "Joshua Zirkzee",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Manchester United",
    "competition_id": "GB1",
    "stadium_name": "Old Trafford",
    "stadium_capacity": 74879
  }
},
{
  "_id": 480762,
  "full_name": "Lisandro Martínez",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Manchester United",
    "competition_id": "GB1",
    "stadium_name": "Old Trafford",
    "stadium_capacity": 74879
  }
},
{
  "_id": 357147,
  "full_name": "Diogo Dalot",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Manchester United",
    "competition_id": "GB1",
    "stadium_name": "Old Trafford",
    "stadium_capacity": 74879
  }
},
{
  "_id": 476701,
  "full_name": "Manuel Ugarte",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Manchester United",
    "competition_id": "GB1",
    "stadium_name": "Old Trafford",
    "stadium_capacity": 74879
  }
},
{
  "_id": 413039,
  "full_name": "Bryan Mbeumo",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "Manchester United",
    "competition_id": "GB1",
    "stadium_name": "Old Trafford",
    "stadium_capacity": 74879
  }
},
{
  "_id": 183288,
  "full_name": "Luke Shaw",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 42000000
  },
  "club": {
    "name": "Manchester United",
    "competition_id": "GB1",
    "stadium_name": "Old Trafford",
    "stadium_capacity": 74879
  }
},
{
  "_id": 177907,
  "full_name": "Harry Maguire",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Manchester United",
    "competition_id": "GB1",
    "stadium_name": "Old Trafford",
    "stadium_capacity": 74879
  }
},
{
  "_id": 31645,
  "full_name": "Anderson",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 31500000
  },
  "club": {
    "name": "Manchester United",
    "competition_id": "GB1",
    "stadium_name": "Old Trafford",
    "stadium_capacity": 74879
  }
},
{
  "_id": 1012564,
  "full_name": "Rayan",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "AFC Bournemouth",
    "competition_id": "GB1",
    "stadium_name": "Vitality Stadium",
    "stadium_capacity": 11307
  }
},
{
  "_id": 955357,
  "full_name": "Junior Kroupi",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "AFC Bournemouth",
    "competition_id": "GB1",
    "stadium_name": "Vitality Stadium",
    "stadium_capacity": 11307
  }
},
{
  "_id": 711337,
  "full_name": "Evanilson",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "AFC Bournemouth",
    "competition_id": "GB1",
    "stadium_name": "Vitality Stadium",
    "stadium_capacity": 11307
  }
},
{
  "_id": 855256,
  "full_name": "Alex Scott",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "AFC Bournemouth",
    "competition_id": "GB1",
    "stadium_name": "Vitality Stadium",
    "stadium_capacity": 11307
  }
},
{
  "_id": 532776,
  "full_name": "Amine Adli",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "AFC Bournemouth",
    "competition_id": "GB1",
    "stadium_name": "Vitality Stadium",
    "stadium_capacity": 11307
  }
},
{
  "_id": 654539,
  "full_name": "Adrien Truffert",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "AFC Bournemouth",
    "competition_id": "GB1",
    "stadium_name": "Vitality Stadium",
    "stadium_capacity": 11307
  }
},
{
  "_id": 277033,
  "full_name": "David Brooks",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "AFC Bournemouth",
    "competition_id": "GB1",
    "stadium_name": "Vitality Stadium",
    "stadium_capacity": 11307
  }
},
{
  "_id": 330659,
  "full_name": "Justin Kluivert",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "AFC Bournemouth",
    "competition_id": "GB1",
    "stadium_name": "Vitality Stadium",
    "stadium_capacity": 11307
  }
},
{
  "_id": 463605,
  "full_name": "Bafodé Diakité",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "AFC Bournemouth",
    "competition_id": "GB1",
    "stadium_name": "Vitality Stadium",
    "stadium_capacity": 11307
  }
},
{
  "_id": 249126,
  "full_name": "Harry Winks",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Leicester City",
    "competition_id": "GB1",
    "stadium_name": "King Power Stadium",
    "stadium_capacity": 32259
  }
},
{
  "_id": 215876,
  "full_name": "Ricardo Pereira",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Leicester City",
    "competition_id": "GB1",
    "stadium_name": "King Power Stadium",
    "stadium_capacity": 32259
  }
},
{
  "_id": 434433,
  "full_name": "Nikola Krstović",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "US Lecce",
    "competition_id": "IT1",
    "stadium_name": "Ettore Giardiniero",
    "stadium_capacity": 31559
  }
},
{
  "_id": 50174,
  "full_name": "Danny Rose",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Watford FC",
    "competition_id": "GB1",
    "stadium_name": "Vicarage Road",
    "stadium_capacity": 21577
  }
},
{
  "_id": 943837,
  "full_name": "Vitor Roque",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Sociedade Esportiva Palmeiras",
    "competition_id": "BRA1",
    "stadium_name": "Nubank Parque",
    "stadium_capacity": 43713
  }
},
{
  "_id": 159372,
  "full_name": "Felipe Anderson",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Sociedade Esportiva Palmeiras",
    "competition_id": "BRA1",
    "stadium_name": "Nubank Parque",
    "stadium_capacity": 43713
  }
},
{
  "_id": 849520,
  "full_name": "Santiago Castro",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Bologna Football Club 1909",
    "competition_id": "IT1",
    "stadium_name": "Stadio Renato Dall’Ara",
    "stadium_capacity": 36462
  }
},
{
  "_id": 197300,
  "full_name": "Federico Bernardeschi",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Bologna Football Club 1909",
    "competition_id": "IT1",
    "stadium_name": "Stadio Renato Dall’Ara",
    "stadium_capacity": 36462
  }
},
{
  "_id": 105521,
  "full_name": "Ciro Immobile",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Bologna Football Club 1909",
    "competition_id": "IT1",
    "stadium_name": "Stadio Renato Dall’Ara",
    "stadium_capacity": 36462
  }
},
{
  "_id": 3235,
  "full_name": "Rio Ferdinand",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Queens Park Rangers",
    "competition_id": "GB1",
    "stadium_name": "Loftus Road Stadium",
    "stadium_capacity": 18360
  }
},
{
  "_id": 3467,
  "full_name": "Shaun Wright-Phillips",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 31500000
  },
  "club": {
    "name": "Queens Park Rangers",
    "competition_id": "GB1",
    "stadium_name": "Loftus Road Stadium",
    "stadium_capacity": 18360
  }
},
{
  "_id": 743386,
  "full_name": "Malick Fofana",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Olympique Lyon",
    "competition_id": "FR1",
    "stadium_name": "Groupama Stadium",
    "stadium_capacity": 59186
  }
},
{
  "_id": 618494,
  "full_name": "Tyler Morton",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Olympique Lyon",
    "competition_id": "FR1",
    "stadium_name": "Groupama Stadium",
    "stadium_capacity": 59186
  }
},
{
  "_id": 190393,
  "full_name": "Corentin Tolisso",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Olympique Lyon",
    "competition_id": "FR1",
    "stadium_name": "Groupama Stadium",
    "stadium_capacity": 59186
  }
},
{
  "_id": 131225,
  "full_name": "Nicolás Tagliafico",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Olympique Lyon",
    "competition_id": "FR1",
    "stadium_name": "Groupama Stadium",
    "stadium_capacity": 59186
  }
},
{
  "_id": 164771,
  "full_name": "Jordan Veretout",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Olympique Lyon",
    "competition_id": "FR1",
    "stadium_name": "Groupama Stadium",
    "stadium_capacity": 59186
  }
},
{
  "_id": 1190411,
  "full_name": "Jesús Rodríguez",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Como 1907",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Sinigaglia",
    "stadium_capacity": 12039
  }
},
{
  "_id": 1061282,
  "full_name": "Assane Diao",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Como 1907",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Sinigaglia",
    "stadium_capacity": 12039
  }
},
{
  "_id": 948278,
  "full_name": "Jacobo Ramón",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Como 1907",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Sinigaglia",
    "stadium_capacity": 12039
  }
},
{
  "_id": 948294,
  "full_name": "Nico Paz",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "Como 1907",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Sinigaglia",
    "stadium_capacity": 12039
  }
},
{
  "_id": 668547,
  "full_name": "Máximo Perrone",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Como 1907",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Sinigaglia",
    "stadium_capacity": 12039
  }
},
{
  "_id": 580451,
  "full_name": "Martin Baturina",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Como 1907",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Sinigaglia",
    "stadium_capacity": 12039
  }
},
{
  "_id": 265078,
  "full_name": "Patrick Cutrone",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Como 1907",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Sinigaglia",
    "stadium_capacity": 12039
  }
},
{
  "_id": 329145,
  "full_name": "Diego Carlos",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Como 1907",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Sinigaglia",
    "stadium_capacity": 12039
  }
},
{
  "_id": 128223,
  "full_name": "Álvaro Morata",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 65000000
  },
  "club": {
    "name": "Como 1907",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Sinigaglia",
    "stadium_capacity": 12039
  }
},
{
  "_id": 164770,
  "full_name": "Raphaël Varane",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "Como 1907",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Sinigaglia",
    "stadium_capacity": 12039
  }
},
{
  "_id": 207929,
  "full_name": "Dele Alli",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 100000000
  },
  "club": {
    "name": "Como 1907",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Sinigaglia",
    "stadium_capacity": 12039
  }
},
{
  "_id": 85370,
  "full_name": "Sergi Roberto",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Como 1907",
    "competition_id": "IT1",
    "stadium_name": "Giuseppe Sinigaglia",
    "stadium_capacity": 12039
  }
},
{
  "_id": 346289,
  "full_name": "Mouctar Diakhaby",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Valencia CF",
    "competition_id": "ES1",
    "stadium_name": "Mestalla",
    "stadium_capacity": 49430
  }
},
{
  "_id": 355861,
  "full_name": "Arnaut Danjuma",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Valencia CF",
    "competition_id": "ES1",
    "stadium_name": "Mestalla",
    "stadium_capacity": 49430
  }
},
{
  "_id": 221322,
  "full_name": "José Gayà",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Valencia CF",
    "competition_id": "ES1",
    "stadium_name": "Mestalla",
    "stadium_capacity": 49430
  }
},
{
  "_id": 733576,
  "full_name": "Alberto Moleiro",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Villarreal CF",
    "competition_id": "ES1",
    "stadium_name": "La Cerámica",
    "stadium_capacity": 23500
  }
},
{
  "_id": 729814,
  "full_name": "Georges Mikautadze",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Villarreal CF",
    "competition_id": "ES1",
    "stadium_name": "La Cerámica",
    "stadium_capacity": 23500
  }
},
{
  "_id": 568157,
  "full_name": "Yéremy Pino",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Villarreal CF",
    "competition_id": "ES1",
    "stadium_name": "La Cerámica",
    "stadium_capacity": 23500
  }
},
{
  "_id": 230784,
  "full_name": "Thomas Partey",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Villarreal CF",
    "competition_id": "ES1",
    "stadium_name": "La Cerámica",
    "stadium_capacity": 23500
  }
},
{
  "_id": 246968,
  "full_name": "Ayoze Pérez",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Villarreal CF",
    "competition_id": "ES1",
    "stadium_name": "La Cerámica",
    "stadium_capacity": 23500
  }
},
{
  "_id": 343052,
  "full_name": "Nicolas Pépé",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 75000000
  },
  "club": {
    "name": "Villarreal CF",
    "competition_id": "ES1",
    "stadium_name": "La Cerámica",
    "stadium_capacity": 23500
  }
},
{
  "_id": 485963,
  "full_name": "Pape Gueye",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Villarreal CF",
    "competition_id": "ES1",
    "stadium_name": "La Cerámica",
    "stadium_capacity": 23500
  }
},
{
  "_id": 126716,
  "full_name": "Paco Alcácer",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Villarreal CF",
    "competition_id": "ES1",
    "stadium_name": "La Cerámica",
    "stadium_capacity": 23500
  }
},
{
  "_id": 177467,
  "full_name": "Gerard Moreno",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Villarreal CF",
    "competition_id": "ES1",
    "stadium_name": "La Cerámica",
    "stadium_capacity": 23500
  }
},
{
  "_id": 59561,
  "full_name": "Dani Parejo",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Villarreal CF",
    "competition_id": "ES1",
    "stadium_name": "La Cerámica",
    "stadium_capacity": 23500
  }
},
{
  "_id": 37579,
  "full_name": "Alexandre Pato",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Villarreal CF",
    "competition_id": "ES1",
    "stadium_name": "La Cerámica",
    "stadium_capacity": 23500
  }
},
{
  "_id": 35207,
  "full_name": "Marco Reus",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Los Angeles Galaxy",
    "competition_id": "MLS1",
    "stadium_name": "Dignity Health Sports Park",
    "stadium_capacity": 27000
  }
},
{
  "_id": 606752,
  "full_name": "Rodrigo Zalazar",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "SC Braga",
    "competition_id": "PO1",
    "stadium_name": "Estádio Municipal de Braga",
    "stadium_capacity": 30286
  }
},
{
  "_id": 29364,
  "full_name": "João Moutinho",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "SC Braga",
    "competition_id": "PO1",
    "stadium_name": "Estádio Municipal de Braga",
    "stadium_capacity": 30286
  }
},
{
  "_id": 1097139,
  "full_name": "Ayyoub Bouaddi",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "LOSC Lille",
    "competition_id": "FR1",
    "stadium_name": "Decathlon Arena-Stade Pierre-Mauroy",
    "stadium_capacity": 50186
  }
},
{
  "_id": 724129,
  "full_name": "Matias Fernandez-Pardo",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "LOSC Lille",
    "competition_id": "FR1",
    "stadium_name": "Decathlon Arena-Stade Pierre-Mauroy",
    "stadium_capacity": 50186
  }
},
{
  "_id": 221025,
  "full_name": "André Gomes",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "LOSC Lille",
    "competition_id": "FR1",
    "stadium_name": "Decathlon Arena-Stade Pierre-Mauroy",
    "stadium_capacity": 50186
  }
},
{
  "_id": 126540,
  "full_name": "Samuel Umtiti",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "LOSC Lille",
    "competition_id": "FR1",
    "stadium_name": "Decathlon Arena-Stade Pierre-Mauroy",
    "stadium_capacity": 50186
  }
},
{
  "_id": 100986,
  "full_name": "Thomas Meunier",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "LOSC Lille",
    "competition_id": "FR1",
    "stadium_name": "Decathlon Arena-Stade Pierre-Mauroy",
    "stadium_capacity": 50186
  }
},
{
  "_id": 65,
  "full_name": "Dimitar Berbatov",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 34500000
  },
  "club": {
    "name": "Panthessalonikios Athlitikos Omilos Konstantinoupoliton",
    "competition_id": "GR1",
    "stadium_name": "Toumba Stadium",
    "stadium_capacity": 28703
  }
},
{
  "_id": 182618,
  "full_name": "Tiemoué Bakayoko",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Panthessalonikios Athlitikos Omilos Konstantinoupoliton",
    "competition_id": "GR1",
    "stadium_name": "Toumba Stadium",
    "stadium_capacity": 28703
  }
},
{
  "_id": 503883,
  "full_name": "Senne Lammens",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Royal Antwerp FC",
    "competition_id": "BE1",
    "stadium_name": "Bosuilstadion",
    "stadium_capacity": 21000
  }
},
{
  "_id": 42710,
  "full_name": "Toby Alderweireld",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Royal Antwerp FC",
    "competition_id": "BE1",
    "stadium_name": "Bosuilstadion",
    "stadium_capacity": 21000
  }
},
{
  "_id": 41982,
  "full_name": "Radja Nainggolan",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Royal Antwerp FC",
    "competition_id": "BE1",
    "stadium_name": "Bosuilstadion",
    "stadium_capacity": 21000
  }
},
{
  "_id": 284854,
  "full_name": "Carles Aleñá",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Deportivo Alavés",
    "competition_id": "ES1",
    "stadium_name": "Mendizorroza",
    "stadium_capacity": 19840
  }
},
{
  "_id": 18922,
  "full_name": "Karim Benzema",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Al-Hilal Saudi Football Club",
    "competition_id": "SA1",
    "stadium_name": "Kingdom Arena",
    "stadium_capacity": 30000
  }
},
{
  "_id": 546543,
  "full_name": "Darwin Núñez",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Al-Hilal Saudi Football Club",
    "competition_id": "SA1",
    "stadium_name": "Kingdom Arena",
    "stadium_capacity": 30000
  }
},
{
  "_id": 266302,
  "full_name": "Sergej Milinković-Savić",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 90000000
  },
  "club": {
    "name": "Al-Hilal Saudi Football Club",
    "competition_id": "SA1",
    "stadium_name": "Kingdom Arena",
    "stadium_capacity": 30000
  }
},
{
  "_id": 339808,
  "full_name": "Theo Hernández",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Al-Hilal Saudi Football Club",
    "competition_id": "SA1",
    "stadium_name": "Kingdom Arena",
    "stadium_capacity": 30000
  }
},
{
  "_id": 323704,
  "full_name": "Malcom",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Al-Hilal Saudi Football Club",
    "competition_id": "SA1",
    "stadium_name": "Kingdom Arena",
    "stadium_capacity": 30000
  }
},
{
  "_id": 225161,
  "full_name": "Rúben Neves",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Al-Hilal Saudi Football Club",
    "competition_id": "SA1",
    "stadium_name": "Kingdom Arena",
    "stadium_capacity": 30000
  }
},
{
  "_id": 182712,
  "full_name": "João Cancelo",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Al-Hilal Saudi Football Club",
    "competition_id": "SA1",
    "stadium_name": "Kingdom Arena",
    "stadium_capacity": 30000
  }
},
{
  "_id": 93128,
  "full_name": "Kalidou Koulibaly",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 75000000
  },
  "club": {
    "name": "Al-Hilal Saudi Football Club",
    "competition_id": "SA1",
    "stadium_name": "Kingdom Arena",
    "stadium_capacity": 30000
  }
},
{
  "_id": 571743,
  "full_name": "Armando Broja",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Burnley FC",
    "competition_id": "GB1",
    "stadium_name": "Turf Moor",
    "stadium_capacity": 21994
  }
},
{
  "_id": 314367,
  "full_name": "Marcus Edwards",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Burnley FC",
    "competition_id": "GB1",
    "stadium_name": "Turf Moor",
    "stadium_capacity": 21994
  }
},
{
  "_id": 95424,
  "full_name": "Kyle Walker",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Burnley FC",
    "competition_id": "GB1",
    "stadium_name": "Turf Moor",
    "stadium_capacity": 21994
  }
},
{
  "_id": 717411,
  "full_name": "Yegor Yarmolyuk",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "Brentford FC",
    "competition_id": "GB1",
    "stadium_name": "Gtech Community Stadium",
    "stadium_capacity": 17250
  }
},
{
  "_id": 823231,
  "full_name": "Dango Ouattara",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Brentford FC",
    "competition_id": "GB1",
    "stadium_name": "Gtech Community Stadium",
    "stadium_capacity": 17250
  }
},
{
  "_id": 823486,
  "full_name": "Michael Kayode",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Brentford FC",
    "competition_id": "GB1",
    "stadium_name": "Gtech Community Stadium",
    "stadium_capacity": 17250
  }
},
{
  "_id": 739443,
  "full_name": "Igor Thiago",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 65000000
  },
  "club": {
    "name": "Brentford FC",
    "competition_id": "GB1",
    "stadium_name": "Gtech Community Stadium",
    "stadium_capacity": 17250
  }
},
{
  "_id": 540941,
  "full_name": "Mikkel Damsgaard",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Brentford FC",
    "competition_id": "GB1",
    "stadium_name": "Gtech Community Stadium",
    "stadium_capacity": 17250
  }
},
{
  "_id": 591949,
  "full_name": "Aaron Hickey",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Brentford FC",
    "competition_id": "GB1",
    "stadium_name": "Gtech Community Stadium",
    "stadium_capacity": 17250
  }
},
{
  "_id": 541231,
  "full_name": "Sepp van den Berg",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "Brentford FC",
    "competition_id": "GB1",
    "stadium_name": "Gtech Community Stadium",
    "stadium_capacity": 17250
  }
},
{
  "_id": 319859,
  "full_name": "Mathias Jensen",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Brentford FC",
    "competition_id": "GB1",
    "stadium_name": "Gtech Community Stadium",
    "stadium_capacity": 17250
  }
},
{
  "_id": 473050,
  "full_name": "Kevin Schade",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Brentford FC",
    "competition_id": "GB1",
    "stadium_name": "Gtech Community Stadium",
    "stadium_capacity": 17250
  }
},
{
  "_id": 469050,
  "full_name": "Nathan Collins",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Brentford FC",
    "competition_id": "GB1",
    "stadium_name": "Gtech Community Stadium",
    "stadium_capacity": 17250
  }
},
{
  "_id": 61651,
  "full_name": "Jordan Henderson",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Brentford FC",
    "competition_id": "GB1",
    "stadium_name": "Gtech Community Stadium",
    "stadium_capacity": 17250
  }
},
{
  "_id": 990148,
  "full_name": "Konstantinos Karetsas",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "KRC Genk",
    "competition_id": "BE1",
    "stadium_name": "Cegeka Arena",
    "stadium_capacity": 23718
  }
},
{
  "_id": 1012534,
  "full_name": "Yankuba Minteh",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Brighton & Hove Albion",
    "competition_id": "GB1",
    "stadium_name": "AMEX Stadium",
    "stadium_capacity": 31876
  }
},
{
  "_id": 973085,
  "full_name": "Carlos Baleba",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Brighton & Hove Albion",
    "competition_id": "GB1",
    "stadium_name": "AMEX Stadium",
    "stadium_capacity": 31876
  }
},
{
  "_id": 565093,
  "full_name": "Bart Verbruggen",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Brighton & Hove Albion",
    "competition_id": "GB1",
    "stadium_name": "AMEX Stadium",
    "stadium_capacity": 31876
  }
},
{
  "_id": 576314,
  "full_name": "Jan Paul van Hecke",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Brighton & Hove Albion",
    "competition_id": "GB1",
    "stadium_name": "AMEX Stadium",
    "stadium_capacity": 31876
  }
},
{
  "_id": 667287,
  "full_name": "Yasin Ayari",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Brighton & Hove Albion",
    "competition_id": "GB1",
    "stadium_name": "AMEX Stadium",
    "stadium_capacity": 31876
  }
},
{
  "_id": 538977,
  "full_name": "Georginio Rutter",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "Brighton & Hove Albion",
    "competition_id": "GB1",
    "stadium_name": "AMEX Stadium",
    "stadium_capacity": 31876
  }
},
{
  "_id": 504849,
  "full_name": "Kaoru Mitoma",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Brighton & Hove Albion",
    "competition_id": "GB1",
    "stadium_name": "AMEX Stadium",
    "stadium_capacity": 31876
  }
},
{
  "_id": 369316,
  "full_name": "Ferdi Kadıoğlu",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Brighton & Hove Albion",
    "competition_id": "GB1",
    "stadium_name": "AMEX Stadium",
    "stadium_capacity": 31876
  }
},
{
  "_id": 415381,
  "full_name": "Mats Wieffer",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Brighton & Hove Albion",
    "competition_id": "GB1",
    "stadium_name": "AMEX Stadium",
    "stadium_capacity": 31876
  }
},
{
  "_id": 895937,
  "full_name": "Marco Palestra",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Cagliari Calcio",
    "competition_id": "IT1",
    "stadium_name": "Unipol Domus",
    "stadium_capacity": 16416
  }
},
{
  "_id": 289446,
  "full_name": "Yerry Mina",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Cagliari Calcio",
    "competition_id": "IT1",
    "stadium_name": "Unipol Domus",
    "stadium_capacity": 16416
  }
},
{
  "_id": 167727,
  "full_name": "Andrea Belotti",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Cagliari Calcio",
    "competition_id": "IT1",
    "stadium_name": "Unipol Domus",
    "stadium_capacity": 16416
  }
},
{
  "_id": 54928,
  "full_name": "Diego Godín",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Cagliari Calcio",
    "competition_id": "IT1",
    "stadium_name": "Unipol Domus",
    "stadium_capacity": 16416
  }
},
{
  "_id": 45320,
  "full_name": "Ángel Di María",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 65000000
  },
  "club": {
    "name": "Club Atlético Rosario Central",
    "competition_id": "ARG1",
    "stadium_name": "Gigante de Arroyito",
    "stadium_capacity": 46755
  }
},
{
  "_id": 90681,
  "full_name": "Eliaquim Mangala",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "GD Estoril Praia",
    "competition_id": "PO1",
    "stadium_name": "Estádio António Coimbra da Mota",
    "stadium_capacity": 5094
  }
},
{
  "_id": 198008,
  "full_name": "André Silva",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Elche CF",
    "competition_id": "ES1",
    "stadium_name": "Manuel Martínez Valero",
    "stadium_capacity": 31388
  }
},
{
  "_id": 55215,
  "full_name": "Javier Pastore",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Elche CF",
    "competition_id": "ES1",
    "stadium_name": "Manuel Martínez Valero",
    "stadium_capacity": 31388
  }
},
{
  "_id": 893661,
  "full_name": "Joel Ordóñez",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 33000000
  },
  "club": {
    "name": "Club Brugge KV",
    "competition_id": "BE1",
    "stadium_name": "Jan Breydelstadion",
    "stadium_capacity": 29062
  }
},
{
  "_id": 780136,
  "full_name": "Aleksandar Stanković",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "Club Brugge KV",
    "competition_id": "BE1",
    "stadium_name": "Jan Breydelstadion",
    "stadium_capacity": 29062
  }
},
{
  "_id": 451677,
  "full_name": "Christos Tzolis",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Club Brugge KV",
    "competition_id": "BE1",
    "stadium_name": "Jan Breydelstadion",
    "stadium_capacity": 29062
  }
},
{
  "_id": 4257,
  "full_name": "Samuel Eto'o",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 42000000
  },
  "club": {
    "name": "Konyaspor",
    "competition_id": "TR1",
    "stadium_name": "Medaş Konya Büyükşehir Stadyumu",
    "stadium_capacity": 41600
  }
},
{
  "_id": 73734,
  "full_name": "Steven Nzonzi",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Konyaspor",
    "competition_id": "TR1",
    "stadium_name": "Medaş Konya Büyükşehir Stadyumu",
    "stadium_capacity": 41600
  }
},
{
  "_id": 39152,
  "full_name": "Radamel Falcao",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Millonarios FC",
    "competition_id": "COL1",
    "stadium_name": "Estadio Nemesio Camacho (El Campín)",
    "stadium_capacity": 36343
  }
},
{
  "_id": 25557,
  "full_name": "Sergio Ramos",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "CF Monterrey",
    "competition_id": "MEX1",
    "stadium_name": "Estadio BBVA",
    "stadium_capacity": 53500
  }
},
{
  "_id": 125165,
  "full_name": "Jesús Corona",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "CF Monterrey",
    "competition_id": "MEX1",
    "stadium_name": "Estadio BBVA",
    "stadium_capacity": 53500
  }
},
{
  "_id": 189441,
  "full_name": "Lucas Ocampos",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "CF Monterrey",
    "competition_id": "MEX1",
    "stadium_name": "Estadio BBVA",
    "stadium_capacity": 53500
  }
},
{
  "_id": 44162,
  "full_name": "Miralem Pjanić",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "PFK CSKA Moskva",
    "competition_id": "RU1",
    "stadium_name": "VEB Arena",
    "stadium_capacity": 30114
  }
},
{
  "_id": 33706,
  "full_name": "Nani",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 36500000
  },
  "club": {
    "name": "CF Estrela Amadora",
    "competition_id": "PO1",
    "stadium_name": "Estádio José Gomes",
    "stadium_capacity": 9288
  }
},
{
  "_id": 37666,
  "full_name": "Arturo Vidal",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 45000000
  },
  "club": {}
},
{
  "_id": 50201,
  "full_name": "Christian Benteke",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "D.C. United",
    "competition_id": "MLS1",
    "stadium_name": "Audi Field",
    "stadium_capacity": 20000
  }
},
{
  "_id": 257462,
  "full_name": "Luka Jović",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Athlitiki Enosi Konstantinoupoleos",
    "competition_id": "GR1",
    "stadium_name": "Allwyn Arena",
    "stadium_capacity": 32500
  }
},
{
  "_id": 182877,
  "full_name": "Anthony Martial",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 65000000
  },
  "club": {
    "name": "Athlitiki Enosi Konstantinoupoleos",
    "competition_id": "GR1",
    "stadium_name": "Allwyn Arena",
    "stadium_capacity": 32500
  }
},
{
  "_id": 149729,
  "full_name": "João Mário",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Athlitiki Enosi Konstantinoupoleos",
    "competition_id": "GR1",
    "stadium_name": "Allwyn Arena",
    "stadium_capacity": 32500
  }
},
{
  "_id": 111630,
  "full_name": "Erik Lamela",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Athlitiki Enosi Konstantinoupoleos",
    "competition_id": "GR1",
    "stadium_name": "Allwyn Arena",
    "stadium_capacity": 32500
  }
},
{
  "_id": 29241,
  "full_name": "Thiago Silva",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Fluminense Football Club",
    "competition_id": "BRA1",
    "stadium_name": "Estádio Jornalista Mário Filho",
    "stadium_capacity": 82238
  }
},
{
  "_id": 80562,
  "full_name": "Hulk",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 48000000
  },
  "club": {
    "name": "Fluminense Football Club",
    "competition_id": "BRA1",
    "stadium_name": "Estádio Jornalista Mário Filho",
    "stadium_capacity": 82238
  }
},
{
  "_id": 15799,
  "full_name": "Santi Cazorla",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Real Oviedo",
    "competition_id": "ES1",
    "stadium_name": "Carlos Tartiere",
    "stadium_capacity": 30500
  }
},
{
  "_id": 286384,
  "full_name": "Eric Bailly",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Real Oviedo",
    "competition_id": "ES1",
    "stadium_name": "Carlos Tartiere",
    "stadium_capacity": 30500
  }
},
{
  "_id": 168157,
  "full_name": "Leander Dendoncker",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "Real Oviedo",
    "competition_id": "ES1",
    "stadium_name": "Carlos Tartiere",
    "stadium_capacity": 30500
  }
},
{
  "_id": 396894,
  "full_name": "Maxi Gómez",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Cádiz CF",
    "competition_id": "ES1",
    "stadium_name": "Nuevo Mirandilla",
    "stadium_capacity": 21094
  }
},
{
  "_id": 181375,
  "full_name": "Sébastien Haller",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Sanfrecce Hiroshima",
    "competition_id": "JAP1",
    "stadium_name": "EDION Peace Wing Hiroshima",
    "stadium_capacity": 28529
  }
},
{
  "_id": 238752,
  "full_name": "Keita Baldé",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "AC Monza",
    "competition_id": "IT1",
    "stadium_name": "Brianteo",
    "stadium_capacity": 17102
  }
},
{
  "_id": 216179,
  "full_name": "Stefano Sensi",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "AC Monza",
    "competition_id": "IT1",
    "stadium_name": "Brianteo",
    "stadium_capacity": 17102
  }
},
{
  "_id": 5878,
  "full_name": "Alberto Gilardino",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Delfino Pescara 1936",
    "competition_id": "IT1",
    "stadium_name": "Adriatico",
    "stadium_capacity": 20476
  }
},
{
  "_id": 75442,
  "full_name": "Nico Gaitán",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "FC Paços de Ferreira",
    "competition_id": "PO1",
    "stadium_name": "Estádio Capital do Móvel",
    "stadium_capacity": 9076
  }
},
{
  "_id": 88590,
  "full_name": "Shkodran Mustafi",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Levante UD",
    "competition_id": "ES1",
    "stadium_name": "Ciutat de València",
    "stadium_capacity": 26354
  }
},
{
  "_id": 34870,
  "full_name": "Roberto Soldado",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Levante UD",
    "competition_id": "ES1",
    "stadium_name": "Ciutat de València",
    "stadium_capacity": 26354
  }
},
{
  "_id": 66515,
  "full_name": "Alex Teixeira",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Panserraikos Serres",
    "competition_id": "GR1",
    "stadium_name": "Dimotiko Gipedo Serron",
    "stadium_capacity": 9500
  }
},
{
  "_id": 272642,
  "full_name": "Allan Saint-Maximin",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "CF América",
    "competition_id": "MEX1",
    "stadium_name": "Estadio Azteca",
    "stadium_capacity": 87523
  }
},
{
  "_id": 221150,
  "full_name": "Dakonam Djené",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Getafe CF",
    "competition_id": "ES1",
    "stadium_name": "Coliseum",
    "stadium_capacity": 16800
  }
},
{
  "_id": 340950,
  "full_name": "Diogo Jota",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 60000000
  },
  "club": {}
},
{
  "_id": 100131,
  "full_name": "William Carvalho",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "CF Pachuca",
    "competition_id": "MEX1",
    "stadium_name": "Estadio Hidalgo",
    "stadium_capacity": 30000
  }
},
{
  "_id": 91970,
  "full_name": "Juan Cuadrado",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "Pisa Sporting Club",
    "competition_id": "IT1",
    "stadium_name": "Cetilar® Arena",
    "stadium_capacity": 12508
  }
},
{
  "_id": 88103,
  "full_name": "James Rodríguez",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "Club León FC",
    "competition_id": "MEX1",
    "stadium_name": "Nou Camp",
    "stadium_capacity": 33943
  }
},
{
  "_id": 572265,
  "full_name": "Lorenzo Lucca",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "SSC Napoli",
    "competition_id": "IT1",
    "stadium_name": "Diego Armando Maradona",
    "stadium_capacity": 54726
  }
},
{
  "_id": 610442,
  "full_name": "Rasmus Højlund",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 65000000
  },
  "club": {
    "name": "SSC Napoli",
    "competition_id": "IT1",
    "stadium_name": "Diego Armando Maradona",
    "stadium_capacity": 54726
  }
},
{
  "_id": 315969,
  "full_name": "Scott McTominay",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "SSC Napoli",
    "competition_id": "IT1",
    "stadium_name": "Diego Armando Maradona",
    "stadium_capacity": 54726
  }
},
{
  "_id": 240414,
  "full_name": "Alex Meret",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "SSC Napoli",
    "competition_id": "IT1",
    "stadium_name": "Diego Armando Maradona",
    "stadium_capacity": 54726
  }
},
{
  "_id": 386446,
  "full_name": "Alessandro Buongiorno",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "SSC Napoli",
    "competition_id": "IT1",
    "stadium_name": "Diego Armando Maradona",
    "stadium_capacity": 54726
  }
},
{
  "_id": 354361,
  "full_name": "Frank Anguissa",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "SSC Napoli",
    "competition_id": "IT1",
    "stadium_name": "Diego Armando Maradona",
    "stadium_capacity": 54726
  }
},
{
  "_id": 469822,
  "full_name": "David Neres",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "SSC Napoli",
    "competition_id": "IT1",
    "stadium_name": "Diego Armando Maradona",
    "stadium_capacity": 54726
  }
},
{
  "_id": 133964,
  "full_name": "Lorenzo Insigne",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 75000000
  },
  "club": {
    "name": "SSC Napoli",
    "competition_id": "IT1",
    "stadium_name": "Diego Armando Maradona",
    "stadium_capacity": 54726
  }
},
{
  "_id": 192735,
  "full_name": "Stanislav Lobotka",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "SSC Napoli",
    "competition_id": "IT1",
    "stadium_name": "Diego Armando Maradona",
    "stadium_capacity": 54726
  }
},
{
  "_id": 165895,
  "full_name": "Matteo Politano",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "SSC Napoli",
    "competition_id": "IT1",
    "stadium_name": "Diego Armando Maradona",
    "stadium_capacity": 54726
  }
},
{
  "_id": 88755,
  "full_name": "Kevin De Bruyne",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 150000000
  },
  "club": {
    "name": "SSC Napoli",
    "competition_id": "IT1",
    "stadium_name": "Diego Armando Maradona",
    "stadium_capacity": 54726
  }
},
{
  "_id": 96341,
  "full_name": "Romelu Lukaku",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 100000000
  },
  "club": {
    "name": "SSC Napoli",
    "competition_id": "IT1",
    "stadium_name": "Diego Armando Maradona",
    "stadium_capacity": 54726
  }
},
{
  "_id": 58358,
  "full_name": "Thomas Müller",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 75000000
  },
  "club": {
    "name": "Vancouver Whitecaps FC",
    "competition_id": "MLS1",
    "stadium_name": "BC Place",
    "stadium_capacity": 54500
  }
},
{
  "_id": 177843,
  "full_name": "Domenico Berardi",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "US Sassuolo",
    "competition_id": "IT1",
    "stadium_name": "Mapei Stadium - Città del Tricolore",
    "stadium_capacity": 21584
  }
},
{
  "_id": 74683,
  "full_name": "Nemanja Matić",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "US Sassuolo",
    "competition_id": "IT1",
    "stadium_name": "Mapei Stadium - Città del Tricolore",
    "stadium_capacity": 21584
  }
},
{
  "_id": 15511,
  "full_name": "Robinho",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 36500000
  },
  "club": {
    "name": "Basaksehir FK",
    "competition_id": "TR1",
    "stadium_name": "Başakşehir Fatih Terim",
    "stadium_capacity": 17067
  }
},
{
  "_id": 35664,
  "full_name": "Mesut Özil",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Basaksehir FK",
    "competition_id": "TR1",
    "stadium_name": "Başakşehir Fatih Terim",
    "stadium_capacity": 17067
  }
},
{
  "_id": 44068,
  "full_name": "Juan Mata",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Melbourne Victory",
    "competition_id": "AUS1",
    "stadium_name": "AAMI Park",
    "stadium_capacity": 30050
  }
},
{
  "_id": 266807,
  "full_name": "Ángel Correa",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Tigres UANL",
    "competition_id": "MEX1",
    "stadium_name": "Estadio Universitario",
    "stadium_capacity": 41886
  }
},
{
  "_id": 74418,
  "full_name": "Jackson Martínez",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Portimonense SC",
    "competition_id": "PO1",
    "stadium_name": "Estádio Municipal de Portimão",
    "stadium_capacity": 4961
  }
},
{
  "_id": 50057,
  "full_name": "Aaron Ramsey",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "UNAM Pumas",
    "competition_id": "MEX1",
    "stadium_name": "Estadio Olímpico Universitario",
    "stadium_capacity": 62700
  }
},
{
  "_id": 229004,
  "full_name": "Moussa Dembélé",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Al-Ettifaq Football Club",
    "competition_id": "SA1",
    "stadium_name": "EGO Stadium",
    "stadium_capacity": 15000
  }
},
{
  "_id": 49499,
  "full_name": "Georginio Wijnaldum",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Al-Ettifaq Football Club",
    "competition_id": "SA1",
    "stadium_name": "EGO Stadium",
    "stadium_capacity": 15000
  }
},
{
  "_id": 157509,
  "full_name": "Kurt Zouma",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "CFR Cluj",
    "competition_id": "RO1",
    "stadium_name": "Dr. Constantin Rădulescu",
    "stadium_capacity": 22198
  }
},
{
  "_id": 284165,
  "full_name": "Steven Bergwijn",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Al-Ittihad Football Club",
    "competition_id": "SA1",
    "stadium_name": "King Abdullah Sports City",
    "stadium_capacity": 62345
  }
},
{
  "_id": 395516,
  "full_name": "Moussa Diaby",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Al-Ittihad Football Club",
    "competition_id": "SA1",
    "stadium_name": "King Abdullah Sports City",
    "stadium_capacity": 62345
  }
},
{
  "_id": 395693,
  "full_name": "Houssem Aouar",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Al-Ittihad Football Club",
    "competition_id": "SA1",
    "stadium_name": "King Abdullah Sports City",
    "stadium_capacity": 62345
  }
},
{
  "_id": 225693,
  "full_name": "Fabinho",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Al-Ittihad Football Club",
    "competition_id": "SA1",
    "stadium_name": "King Abdullah Sports City",
    "stadium_capacity": 62345
  }
},
{
  "_id": 141050,
  "full_name": "Danilo Pereira",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Al-Ittihad Football Club",
    "competition_id": "SA1",
    "stadium_name": "King Abdullah Sports City",
    "stadium_capacity": 62345
  }
},
{
  "_id": 75615,
  "full_name": "Douglas Costa",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Sydney FC",
    "competition_id": "AUS1",
    "stadium_name": "Allianz Stadium Sydney",
    "stadium_capacity": 45500
  }
},
{
  "_id": 140776,
  "full_name": "Yannick Carrasco",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Al-Shabab Club",
    "competition_id": "SA1",
    "stadium_name": "SHG Arena",
    "stadium_capacity": 15000
  }
},
{
  "_id": 324690,
  "full_name": "Jonathan Ikoné",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Paris FC",
    "competition_id": "FR1",
    "stadium_name": "Stade Jean Bouin",
    "stadium_capacity": 19904
  }
},
{
  "_id": 122155,
  "full_name": "Willian José",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Esporte Clube Bahia",
    "competition_id": "BRA1",
    "stadium_name": "Arena Fonte Nova",
    "stadium_capacity": 47364
  }
},
{
  "_id": 125858,
  "full_name": "Kerem Demirbay",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "Kasimpasa",
    "competition_id": "TR1",
    "stadium_name": "Recep Tayyip Erdoğan Stadyumu",
    "stadium_capacity": 13797
  }
},
{
  "_id": 46741,
  "full_name": "David Luiz",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Fortaleza Esporte Clube",
    "competition_id": "BRA1",
    "stadium_name": "Estádio Governador Plácido Castelo",
    "stadium_capacity": 63904
  }
},
{
  "_id": 229005,
  "full_name": "Abdou Diallo",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {}
},
{
  "_id": 119228,
  "full_name": "Luis Muriel",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Junior FC",
    "competition_id": "COL1",
    "stadium_name": "Metropolitano Roberto Meléndez",
    "stadium_capacity": 46692
  }
},
{
  "_id": 1005575,
  "full_name": "Vitor Reis",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Girona FC",
    "competition_id": "ES1",
    "stadium_name": "Montilivi",
    "stadium_capacity": 14624
  }
},
{
  "_id": 537382,
  "full_name": "Bryan Gil",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Girona FC",
    "competition_id": "ES1",
    "stadium_name": "Montilivi",
    "stadium_capacity": 14624
  }
},
{
  "_id": 264372,
  "full_name": "Viktor Tsygankov",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Girona FC",
    "competition_id": "ES1",
    "stadium_name": "Montilivi",
    "stadium_capacity": 14624
  }
},
{
  "_id": 288255,
  "full_name": "Donny van de Beek",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Girona FC",
    "competition_id": "ES1",
    "stadium_name": "Montilivi",
    "stadium_capacity": 14624
  }
},
{
  "_id": 205562,
  "full_name": "Thomas Lemar",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Girona FC",
    "competition_id": "ES1",
    "stadium_name": "Montilivi",
    "stadium_capacity": 14624
  }
},
{
  "_id": 35047,
  "full_name": "Axel Witsel",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Girona FC",
    "competition_id": "ES1",
    "stadium_name": "Montilivi",
    "stadium_capacity": 14624
  }
},
{
  "_id": 569366,
  "full_name": "Enzo Millot",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 42000000
  },
  "club": {
    "name": "Al-Ahli Saudi Football Club",
    "competition_id": "SA1",
    "stadium_name": "King Abdullah Sports City",
    "stadium_capacity": 62345
  }
},
{
  "_id": 524481,
  "full_name": "Roger Ibañez",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Al-Ahli Saudi Football Club",
    "competition_id": "SA1",
    "stadium_name": "King Abdullah Sports City",
    "stadium_capacity": 62345
  }
},
{
  "_id": 340879,
  "full_name": "Merih Demiral",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Al-Ahli Saudi Football Club",
    "competition_id": "SA1",
    "stadium_name": "King Abdullah Sports City",
    "stadium_capacity": 62345
  }
},
{
  "_id": 251664,
  "full_name": "Ivan Toney",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "Al-Ahli Saudi Football Club",
    "competition_id": "SA1",
    "stadium_name": "King Abdullah Sports City",
    "stadium_capacity": 62345
  }
},
{
  "_id": 294808,
  "full_name": "Franck Kessié",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Al-Ahli Saudi Football Club",
    "competition_id": "SA1",
    "stadium_name": "King Abdullah Sports City",
    "stadium_capacity": 62345
  }
},
{
  "_id": 442531,
  "full_name": "Edouard Mendy",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "Al-Ahli Saudi Football Club",
    "competition_id": "SA1",
    "stadium_name": "King Abdullah Sports City",
    "stadium_capacity": 62345
  }
},
{
  "_id": 131789,
  "full_name": "Roberto Firmino",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 90000000
  },
  "club": {
    "name": "Al-Ahli Saudi Football Club",
    "competition_id": "SA1",
    "stadium_name": "King Abdullah Sports City",
    "stadium_capacity": 62345
  }
},
{
  "_id": 171424,
  "full_name": "Riyad Mahrez",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Al-Ahli Saudi Football Club",
    "competition_id": "SA1",
    "stadium_name": "King Abdullah Sports City",
    "stadium_capacity": 62345
  }
},
{
  "_id": 8198,
  "full_name": "Cristiano Ronaldo",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 120000000
  },
  "club": {
    "name": "Al-Nassr Football Club",
    "competition_id": "SA1",
    "stadium_name": "Al-Awwal Park",
    "stadium_capacity": 25000
  }
},
{
  "_id": 666234,
  "full_name": "Mohamed Simakan",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Al-Nassr Football Club",
    "competition_id": "SA1",
    "stadium_name": "Al-Awwal Park",
    "stadium_capacity": 25000
  }
},
{
  "_id": 243714,
  "full_name": "Kingsley Coman",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 65000000
  },
  "club": {
    "name": "Al-Nassr Football Club",
    "competition_id": "SA1",
    "stadium_name": "Al-Awwal Park",
    "stadium_capacity": 25000
  }
},
{
  "_id": 462250,
  "full_name": "João Félix",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 100000000
  },
  "club": {
    "name": "Al-Nassr Football Club",
    "competition_id": "SA1",
    "stadium_name": "Al-Awwal Park",
    "stadium_capacity": 25000
  }
},
{
  "_id": 200512,
  "full_name": "Sadio Mané",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 150000000
  },
  "club": {
    "name": "Al-Nassr Football Club",
    "competition_id": "SA1",
    "stadium_name": "Al-Awwal Park",
    "stadium_capacity": 25000
  }
},
{
  "_id": 156617,
  "full_name": "Marcelo Brozović",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 60000000
  },
  "club": {
    "name": "Al-Nassr Football Club",
    "competition_id": "SA1",
    "stadium_name": "Al-Awwal Park",
    "stadium_capacity": 25000
  }
},
{
  "_id": 158863,
  "full_name": "Iñigo Martínez",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "Al-Nassr Football Club",
    "competition_id": "SA1",
    "stadium_name": "Al-Awwal Park",
    "stadium_capacity": 25000
  }
},
{
  "_id": 1390649,
  "full_name": "Yan Diomande",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 90000000
  },
  "club": {
    "name": "RB Leipzig",
    "competition_id": "L1",
    "stadium_name": "Red Bull Arena",
    "stadium_capacity": 47069
  }
},
{
  "_id": 957874,
  "full_name": "Rômulo",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "RB Leipzig",
    "competition_id": "L1",
    "stadium_name": "Red Bull Arena",
    "stadium_capacity": 47069
  }
},
{
  "_id": 894914,
  "full_name": "Antonio Nusa",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 32000000
  },
  "club": {
    "name": "RB Leipzig",
    "competition_id": "L1",
    "stadium_name": "Red Bull Arena",
    "stadium_capacity": 47069
  }
},
{
  "_id": 565424,
  "full_name": "Johan Bakayoko",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "RB Leipzig",
    "competition_id": "L1",
    "stadium_name": "Red Bull Arena",
    "stadium_capacity": 47069
  }
},
{
  "_id": 566931,
  "full_name": "Xavi Simons",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "RB Leipzig",
    "competition_id": "L1",
    "stadium_name": "Red Bull Arena",
    "stadium_capacity": 47069
  }
},
{
  "_id": 618472,
  "full_name": "Castello Lukeba",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 50000000
  },
  "club": {
    "name": "RB Leipzig",
    "competition_id": "L1",
    "stadium_name": "Red Bull Arena",
    "stadium_capacity": 47069
  }
},
{
  "_id": 324278,
  "full_name": "Christoph Baumgartner",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "RB Leipzig",
    "competition_id": "L1",
    "stadium_name": "Red Bull Arena",
    "stadium_capacity": 47069
  }
},
{
  "_id": 420210,
  "full_name": "Lutsharel Geertruida",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "RB Leipzig",
    "competition_id": "L1",
    "stadium_name": "Red Bull Arena",
    "stadium_capacity": 47069
  }
},
{
  "_id": 170527,
  "full_name": "Timo Werner",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "RB Leipzig",
    "competition_id": "L1",
    "stadium_name": "Red Bull Arena",
    "stadium_capacity": 47069
  }
},
{
  "_id": 215599,
  "full_name": "Lukas Klostermann",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 38000000
  },
  "club": {
    "name": "RB Leipzig",
    "competition_id": "L1",
    "stadium_name": "Red Bull Arena",
    "stadium_capacity": 47069
  }
},
{
  "_id": 554903,
  "full_name": "Mateo Retegui",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "Al-Qadsiah Saudi Football Club",
    "competition_id": "SA1",
    "stadium_name": "Prince Mohamed bin Fahd Stadium",
    "stadium_capacity": 26000
  }
},
{
  "_id": 231289,
  "full_name": "Otávio",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Al-Qadsiah Saudi Football Club",
    "competition_id": "SA1",
    "stadium_name": "Prince Mohamed bin Fahd Stadium",
    "stadium_capacity": 26000
  }
},
{
  "_id": 196792,
  "full_name": "Julian Weigl",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Al-Qadsiah Saudi Football Club",
    "competition_id": "SA1",
    "stadium_name": "Prince Mohamed bin Fahd Stadium",
    "stadium_capacity": 26000
  }
},
{
  "_id": 58884,
  "full_name": "Nacho Fernández",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Al-Qadsiah Saudi Football Club",
    "competition_id": "SA1",
    "stadium_name": "Prince Mohamed bin Fahd Stadium",
    "stadium_capacity": 26000
  }
},
{
  "_id": 327757,
  "full_name": "Krzysztof Piatek",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 40000000
  },
  "club": {}
},
{
  "_id": 56818,
  "full_name": "Morgan Schneiderlin",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Athlitiki Enosi Kifisias",
    "competition_id": "GR1",
    "stadium_name": "Gipedo Neapolis",
    "stadium_capacity": 4999
  }
},
{
  "_id": 93720,
  "full_name": "Alexandre Lacazette",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Neom Sports Club",
    "competition_id": "SA1",
    "stadium_name": "King Khalid Sport City Stadium",
    "stadium_capacity": 12000
  }
},
{
  "_id": 146795,
  "full_name": "Ryan Fraser",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Western Sydney Wanderers",
    "competition_id": "AUS1",
    "stadium_name": "CommBank Stadium",
    "stadium_capacity": 30000
  }
},
{
  "_id": 272999,
  "full_name": "Miguel Almirón",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 35000000
  },
  "club": {
    "name": "Atlanta United Football Club",
    "competition_id": "MLS1",
    "stadium_name": "Mercedes-Benz Stadium",
    "stadium_capacity": 73019
  }
},
{
  "_id": 17965,
  "full_name": "Hugo Lloris",
  "profile": {
    "position": "Goalkeeper",
    "peak_valuation_eur": 30000000
  },
  "club": {
    "name": "Los Angeles Football Club",
    "competition_id": "MLS1",
    "stadium_name": "BMO Stadium",
    "stadium_capacity": 22000
  }
},
{
  "_id": 91845,
  "full_name": "Heung-min Son",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 90000000
  },
  "club": {
    "name": "Los Angeles Football Club",
    "competition_id": "MLS1",
    "stadium_name": "BMO Stadium",
    "stadium_capacity": 22000
  }
},
{
  "_id": 255901,
  "full_name": "Rodrigo De Paul",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 40000000
  },
  "club": {
    "name": "Club Internacional de Fútbol Miami",
    "competition_id": "MLS1",
    "stadium_name": "Nu Stadium",
    "stadium_capacity": 26700
  }
},
{
  "_id": 69751,
  "full_name": "Jordi Alba",
  "profile": {
    "position": "Defender",
    "peak_valuation_eur": 70000000
  },
  "club": {
    "name": "Club Internacional de Fútbol Miami",
    "competition_id": "MLS1",
    "stadium_name": "Nu Stadium",
    "stadium_capacity": 26700
  }
},
{
  "_id": 28003,
  "full_name": "Lionel Messi",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 180000000
  },
  "club": {
    "name": "Club Internacional de Fútbol Miami",
    "competition_id": "MLS1",
    "stadium_name": "Nu Stadium",
    "stadium_capacity": 26700
  }
},
{
  "_id": 44352,
  "full_name": "Luis Suárez",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 90000000
  },
  "club": {
    "name": "Club Internacional de Fútbol Miami",
    "competition_id": "MLS1",
    "stadium_name": "Nu Stadium",
    "stadium_capacity": 26700
  }
},
{
  "_id": 65230,
  "full_name": "Sergio Busquets",
  "profile": {
    "position": "Midfield",
    "peak_valuation_eur": 80000000
  },
  "club": {
    "name": "Club Internacional de Fútbol Miami",
    "competition_id": "MLS1",
    "stadium_name": "Nu Stadium",
    "stadium_capacity": 26700
  }
},
{
  "_id": 145988,
  "full_name": "Wilfried Zaha",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 55000000
  },
  "club": {
    "name": "Charlotte Football Club",
    "competition_id": "MLS1",
    "stadium_name": "Bank of America Stadium",
    "stadium_capacity": 75412
  }
},
{
  "_id": 316889,
  "full_name": "Hirving Lozano",
  "profile": {
    "position": "Attack",
    "peak_valuation_eur": 45000000
  },
  "club": {
    "name": "San Diego Football Club",
    "competition_id": "MLS1",
    "stadium_name": "Snapdragon Stadium",
    "stadium_capacity": 35000
  }
}]

*/