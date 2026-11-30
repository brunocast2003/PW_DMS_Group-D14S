db.createCollection("Matches", {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: [
        'game_id',
        'competition_id',
        'season',
        'date',
        'home_club',
        'away_club',
        'events'
      ],
      properties: {
        game_id: {
          bsonType: 'int',
          minimum: 1
        },
        competition_id: {
          bsonType: 'string',
          minLength: 1
        },
        season: {
          bsonType: 'int',
          minimum: 1900,
          maximum: 2100
        },
        date: {
          bsonType: 'date'
        },
        home_club: {
          bsonType: 'object',
          required: [
            'club_id',
            'name',
            'goals'
          ],
          properties: {
            club_id: {
              bsonType: 'int'
            },
            name: {
              bsonType: 'string',
              minLength: 1
            },
            goals: {
              bsonType: 'int',
              minimum: 0
            }
          }
        },
        away_club: {
          bsonType: 'object',
          required: [
            'club_id',
            'name',
            'goals'
          ],
          properties: {
            club_id: {
              bsonType: 'int'
            },
            name: {
              bsonType: 'string',
              minLength: 1
            },
            goals: {
              bsonType: 'int',
              minimum: 0
            }
          }
        },
        events: {
          bsonType: 'array'
        }
      }
    }
  }
});