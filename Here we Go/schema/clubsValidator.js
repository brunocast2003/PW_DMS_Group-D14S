db.createCollection("clubs", {
validator: {
  $jsonSchema: {
    bsonType: 'object',
    title: 'Validazione Documento Club',
    required: [
      '_id',
      'name',
      'competition_id',
      'squad_stats',
      'stadium'
    ],
    additionalProperties: false,
    properties: {
      _id: {
        bsonType: [
          'int',
          'long'
        ],
        minimum: 1,
        description: 'Identificativo numerico univoco positivo del club.'
      },
      name: {
        bsonType: 'string',
        minLength: 2,
        description: 'Nome ufficiale del club (obbligatorio).'
      },
      competition_id: {
        bsonType: 'string',
        pattern: '^[A-Z]{1,5}[0-9]$',
        description: 'Codice campionato domestico (es. IT1, GB1, ES1).'
      },
      current_coach: {
        bsonType: [
          'string',
          'null'
        ],
        minLength: 1,
        description: 'Allenatore attuale; può essere Unknown se non noto.'
      },
      market_value_eur: {
        bsonType: [
          'int',
          'long',
          'double',
          'null'
        ],
        minimum: 0,
        description: 'Valore di mercato complessivo della rosa (>= 0).'
      },
      net_transfer_record: {
        bsonType: [
          'string',
          'null'
        ],
        description: 'Saldo trasferimenti in forma testuale Transfermarkt (es. €-54.30m).'
      },
      squad_stats: {
        bsonType: 'object',
        required: [
          'squad_size',
          'average_age',
          'foreigners_number',
          'foreigners_percentage',
          'national_team_players'
        ],
        additionalProperties: false,
        properties: {
          squad_size: {
            bsonType: [
              'int',
              'long'
            ],
            minimum: 0,
            maximum: 80,
            description: 'Numero di giocatori in rosa.'
          },
          average_age: {
            bsonType: [
              'double',
              'int'
            ],
            minimum: 0,
            maximum: 45,
            description: 'Età media della rosa.'
          },
          foreigners_number: {
            bsonType: [
              'int',
              'long'
            ],
            minimum: 0,
            maximum: 80
          },
          foreigners_percentage: {
            bsonType: [
              'double',
              'int'
            ],
            minimum: 0,
            maximum: 100,
            description: 'Percentuale stranieri in rosa (0–100).'
          },
          national_team_players: {
            bsonType: [
              'int',
              'long'
            ],
            minimum: 0,
            maximum: 80
          }
        }
      },
      stadium: {
        bsonType: 'object',
        required: [
          'name',
          'capacity',
          'location'
        ],
        additionalProperties: false,
        properties: {
          name: {
            bsonType: 'string',
            minLength: 1,
            description: 'Nome dello stadio.'
          },
          capacity: {
            bsonType: [
              'int',
              'long'
            ],
            minimum: 0,
            maximum: 120000,
            description: 'Capienza stadio.'
          },
          location: {
            bsonType: [
              'object',
              'null'
            ],
            required: [
              'type',
              'coordinates'
            ],
            additionalProperties: false,
            description: 'Punto GeoJSON per indice 2dsphere (coordinates: [lon, lat]).',
            properties: {
              type: {
                bsonType: 'string',
                'enum': [
                  'Point'
                ]
              },
              coordinates: {
                bsonType: 'array',
                minItems: 2,
                maxItems: 2,
                items: [
                  {
                    bsonType: [
                      'double',
                      'int'
                    ],
                    minimum: -180,
                    maximum: 180,
                    description: 'Longitudine WGS84.'
                  },
                  {
                    bsonType: [
                      'double',
                      'int'
                    ],
                    minimum: -90,
                    maximum: 90,
                    description: 'Latitudine WGS84.'
                  }
                ]
              }
            }
          }
        }
      }
    }
  }
},
validationLevel: "strict",
validationAction: "error"
});
