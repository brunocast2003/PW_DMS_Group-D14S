db.runCommand({
  collMod: "Player_Stats",
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: [
        'game_id',
        'player_id',
        'club_id',
        'minutes_played',
        'goals',
        'assists',
        'yellow_cards',
        'red_cards',
        'date'
      ],
      properties: {
        game_id: {
          bsonType: 'int',
          minimum: 1
        },
        player_id: {
          bsonType: 'int',
          minimum: 1
        },
        club_id: {
          bsonType: 'int',
          minimum: 1
        },
        date: {
          bsonType: 'date'
        },
        lineup_type: {
          'enum': [
            'starting_lineup',
            'substitutes'
          ]
        },
        number: {
          bsonType: 'int',
          minimum: 1,
          maximum: 99
        },
        team_captain: {
          bsonType: 'bool'
        },
        minutes_played: {
          bsonType: 'int',
          minimum: 0,
          maximum: 130
        },
        goals: {
          bsonType: 'int',
          minimum: 0
        },
        assists: {
          bsonType: 'int',
          minimum: 0
        },
        yellow_cards: {
          bsonType: 'int',
          minimum: 0,
          maximum: 2
        },
        red_cards: {
          bsonType: 'int',
          minimum: 0,
          maximum: 1
        }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
});