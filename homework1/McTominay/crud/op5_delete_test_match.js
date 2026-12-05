// use("Soccer_Project_DMS");

db.Matches.deleteOne({ game_id: 9000001 });
db.Player_Stats.deleteMany({ game_id: 9000001 });