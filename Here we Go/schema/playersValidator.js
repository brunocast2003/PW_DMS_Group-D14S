db.createCollection("players", {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      title: 'Validazione Documento Calciatore',
      required: [
        '_id',
        'full_name',
        'bio',
        'profile'
      ],
      additionalProperties: false,
      properties: {
        _id: {
          bsonType: [
            'int',
            'long'
          ],
          minimum: 1,
          description: 'Identificativo numerico univoco positivo del giocatore.'
        },
        full_name: {
          bsonType: 'string',
          minLength: 2,
          description: 'Nome completo del calciatore (obbligatorio).'
        },
        bio: {
          bsonType: 'object',
          required: [
            'first_name',
            'last_name',
            'date_of_birth',
            'citizenship'
          ],
          properties: {
            first_name: {
              bsonType: [
                'string',
                'null'
              ],
              description: 'Nome di battesimo; può essere vuoto o null per giocatori noti con un solo nome.'
            },
            last_name: {
              bsonType: 'string',
              minLength: 1
            },
            date_of_birth: {
              bsonType: [
                'string',
                'null'
              ],
              pattern: '^\\d{4}-\\d{2}-\\d{2}$',
              description: 'Data di nascita in formato ISO YYYY-MM-DD.'
            },
            city_of_birth: {
              bsonType: [
                'string',
                'null'
              ]
            },
            country_of_birth: {
              bsonType: [
                'string',
                'null'
              ]
            },
            birth_city_location: {
              bsonType: [
                'object',
                'null'
              ],
              required: [
                'type',
                'coordinates'
              ],
              additionalProperties: false,
              description: 'Punto GeoJSON della città di nascita (coordinates: [lon, lat]).',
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
            },
            citizenship: {
              bsonType: 'string',
              minLength: 2
            },
            height_in_cm: {
              bsonType: [
                'int',
                'null'
              ],
              minimum: 140,
              maximum: 230,
              description: 'Altezza in centimetri compresa tra 140 e 230.'
            },
            foot: {
              bsonType: [
                'string',
                'null'
              ],
              'enum': [
                'left',
                'right',
                'both',
                null
              ],
              description: 'Piede preferito: left, right, both oppure null.'
            }
          }
        },
        profile: {
          bsonType: 'object',
          required: [
            'position',
            'club_id',
            'club_name'
          ],
          properties: {
            position: {
              bsonType: 'string',
              'enum': [
                'Goalkeeper',
                'Defender',
                'Midfield',
                'Attack',
                'Missing'
              ],
              description: 'Ruolo principale del giocatore.'
            },
            sub_position: {
              bsonType: [
                'string',
                'null'
              ]
            },
            club_id: {
              bsonType: [
                'int',
                'long'
              ],
              minimum: 1
            },
            club_name: {
              bsonType: 'string',
              minLength: 1
            },
            contract_expires: {
              bsonType: [
                'string',
                'null'
              ],
              pattern: '^\\d{4}-\\d{2}-\\d{2}$'
            },
            peak_valuation_eur: {
              bsonType: [
                'int',
                'long',
                'double',
                'null'
              ],
              minimum: 0
            }
          }
        },
        market_valuations: {
          bsonType: 'array',
          items: {
            bsonType: 'object',
            required: [
              'date',
              'value_eur',
              'club_id'
            ],
            properties: {
              date: {
                bsonType: 'string',
                pattern: '^\\d{4}-\\d{2}-\\d{2}$'
              },
              value_eur: {
                bsonType: [
                  'int',
                  'long',
                  'double'
                ],
                minimum: 0
              },
              club_id: {
                bsonType: [
                  'int',
                  'long'
                ],
                minimum: 1
              }
            }
          }
        },
        transfers_history: {
          bsonType: 'array',
          items: {
            bsonType: 'object',
            required: [
              'date',
              'season',
              'from_club_id',
              'to_club_id',
              'fee_eur'
            ],
            properties: {
              date: {
                bsonType: [
                  'string',
                  'null'
                ],
                pattern: '^\\d{4}-\\d{2}-\\d{2}$'
              },
              season: {
                bsonType: 'string',
                pattern: '^\\d{2}/\\d{2}$',
                description: 'Stagione calcistica in formato YY/YY (es. 05/06).'
              },
              from_club_id: {
                bsonType: [
                  'int',
                  'long'
                ],
                minimum: 1
              },
              from_club_name: {
                bsonType: 'string'
              },
              to_club_id: {
                bsonType: [
                  'int',
                  'long'
                ],
                minimum: 1
              },
              to_club_name: {
                bsonType: 'string'
              },
              fee_eur: {
                bsonType: [
                  'int',
                  'long',
                  'double',
                  'null'
                ],
                minimum: 0
              },
              valuation_at_transfer_eur: {
                bsonType: [
                  'int',
                  'long',
                  'double',
                  'null'
                ],
                minimum: 0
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