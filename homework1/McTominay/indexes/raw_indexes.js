db.Games.createIndex({ game_id: 1 });
db.Game_Events.createIndex({ game_id: 1 });
db.Appearances.createIndex({ game_id: 1, player_id: 1 });
db.Game_Lineups.createIndex({ game_id: 1, player_id: 1 });