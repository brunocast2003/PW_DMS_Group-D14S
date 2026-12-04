// Caricamento grafo unificato D14S (CSV prodotti da export_csv_from_json.py)
// I CSV devono stare nella cartella import di Neo4j (file:///...).
// Consigliato: PERIODIC COMMIT via driver Python (load_via_driver.py) per file grandi.
// Questa versione usa CALL {} IN TRANSACTIONS (Neo4j 5+).

// --- Competition ---
LOAD CSV WITH HEADERS FROM 'file:///competitions.csv' AS row
CALL {
  WITH row
  MERGE (c:Competition {competition_id: row.competition_id})
} IN TRANSACTIONS OF 5000 ROWS;

// --- Club ---
LOAD CSV WITH HEADERS FROM 'file:///clubs.csv' AS row
CALL {
  WITH row
  MERGE (cl:Club {club_id: toInteger(row.club_id)})
  SET cl.name = row.name,
      cl.competition_id = row.competition_id,
      cl.market_value_eur = toInteger(row.market_value_eur),
      cl.squad_size = toInteger(row.squad_size),
      cl.average_age = CASE WHEN row.average_age = '' THEN null ELSE toFloat(row.average_age) END,
      cl.foreigners_percentage = CASE WHEN row.foreigners_percentage = '' THEN null ELSE toFloat(row.foreigners_percentage) END,
      cl.stadium_name = row.stadium_name,
      cl.stadium_capacity = toInteger(row.stadium_capacity),
      cl.lon = CASE WHEN row.lon = '' THEN null ELSE toFloat(row.lon) END,
      cl.lat = CASE WHEN row.lat = '' THEN null ELSE toFloat(row.lat) END
  WITH cl, row
  WHERE row.competition_id <> ''
  MATCH (comp:Competition {competition_id: row.competition_id})
  MERGE (cl)-[:IN_COMPETITION]->(comp)
} IN TRANSACTIONS OF 2000 ROWS;

// --- Player ---
LOAD CSV WITH HEADERS FROM 'file:///players.csv' AS row
CALL {
  WITH row
  MERGE (p:Player {player_id: toInteger(row.player_id)})
  SET p.full_name = row.full_name,
      p.date_of_birth = row.date_of_birth,
      p.country_of_birth = row.country_of_birth,
      p.citizenship = row.citizenship,
      p.height_in_cm = CASE WHEN row.height_in_cm = '' THEN null ELSE toInteger(row.height_in_cm) END,
      p.foot = row.foot,
      p.position = row.position,
      p.sub_position = row.sub_position,
      p.club_id = CASE WHEN row.club_id = '' THEN null ELSE toInteger(row.club_id) END,
      p.contract_expires = CASE WHEN row.contract_expires = '' THEN null ELSE row.contract_expires END,
      p.peak_valuation_eur = toInteger(row.peak_valuation_eur)
  WITH p, row
  WHERE row.club_id <> ''
  MATCH (cl:Club {club_id: toInteger(row.club_id)})
  MERGE (p)-[:CURRENTLY_AT]->(cl)
} IN TRANSACTIONS OF 2000 ROWS;

// --- Transfers ---
LOAD CSV WITH HEADERS FROM 'file:///transfers.csv' AS row
CALL {
  WITH row
  MATCH (p:Player {player_id: toInteger(row.player_id)})
  WHERE row.to_club_id <> ''
  MATCH (to:Club {club_id: toInteger(row.to_club_id)})
  MERGE (p)-[t:TRANSFERRED_TO {date: row.date, to_club_id: toInteger(row.to_club_id)}]->(to)
  SET t.season = row.season,
      t.fee_eur = CASE WHEN row.fee_eur = '' THEN null ELSE toInteger(row.fee_eur) END,
      t.from_club_id = CASE WHEN row.from_club_id = '' THEN null ELSE toInteger(row.from_club_id) END,
      t.valuation_at_transfer_eur = CASE WHEN row.valuation_at_transfer_eur = '' THEN null ELSE toInteger(row.valuation_at_transfer_eur) END
} IN TRANSACTIONS OF 5000 ROWS;

// --- Matches ---
LOAD CSV WITH HEADERS FROM 'file:///matches.csv' AS row
CALL {
  WITH row
  MERGE (m:Match {game_id: toInteger(row.game_id)})
  SET m.competition_id = row.competition_id,
      m.season = CASE WHEN row.season = '' THEN null ELSE toInteger(row.season) END,
      m.date = row.date,
      m.round = row.round,
      m.stadium = row.stadium,
      m.attendance = CASE WHEN row.attendance = '' THEN null ELSE toInteger(row.attendance) END,
      m.referee = row.referee,
      m.home_goals = CASE WHEN row.home_goals = '' THEN null ELSE toInteger(row.home_goals) END,
      m.away_goals = CASE WHEN row.away_goals = '' THEN null ELSE toInteger(row.away_goals) END
  WITH m, row
  OPTIONAL MATCH (comp:Competition {competition_id: row.competition_id})
  FOREACH (_ IN CASE WHEN comp IS NULL THEN [] ELSE [1] END | MERGE (m)-[:IN_COMPETITION]->(comp))
  WITH m, row
  OPTIONAL MATCH (h:Club {club_id: toInteger(row.home_club_id)})
  FOREACH (_ IN CASE WHEN h IS NULL OR row.home_club_id = '' THEN [] ELSE [1] END | MERGE (m)-[:HOME_TEAM]->(h))
  WITH m, row
  OPTIONAL MATCH (a:Club {club_id: toInteger(row.away_club_id)})
  FOREACH (_ IN CASE WHEN a IS NULL OR row.away_club_id = '' THEN [] ELSE [1] END | MERGE (m)-[:AWAY_TEAM]->(a))
} IN TRANSACTIONS OF 2000 ROWS;

// --- Appearances (Player_Stats) ---
LOAD CSV WITH HEADERS FROM 'file:///appearances.csv' AS row
CALL {
  WITH row
  MATCH (p:Player {player_id: toInteger(row.player_id)})
  MATCH (m:Match {game_id: toInteger(row.game_id)})
  MERGE (p)-[r:APPEARED_IN]->(m)
  SET r.minutes_played = CASE WHEN row.minutes_played = '' THEN null ELSE toInteger(row.minutes_played) END,
      r.goals = toInteger(row.goals),
      r.assists = toInteger(row.assists),
      r.yellow_cards = toInteger(row.yellow_cards),
      r.red_cards = toInteger(row.red_cards),
      r.lineup_type = row.lineup_type,
      r.position = row.position,
      r.club_id = CASE WHEN row.club_id = '' THEN null ELSE toInteger(row.club_id) END
} IN TRANSACTIONS OF 5000 ROWS;

// --- Goal events (subset of events) ---
LOAD CSV WITH HEADERS FROM 'file:///events.csv' AS row
CALL {
  WITH row
  WITH row WHERE row.type = 'Goals' AND row.player_id <> ''
  MATCH (p:Player {player_id: toInteger(row.player_id)})
  MATCH (m:Match {game_id: toInteger(row.game_id)})
  MERGE (p)-[g:SCORED {game_event_id: row.game_event_id}]->(m)
  SET g.minute = CASE WHEN row.minute = '' THEN null ELSE toInteger(row.minute) END,
      g.club_id = CASE WHEN row.club_id = '' THEN null ELSE toInteger(row.club_id) END
} IN TRANSACTIONS OF 5000 ROWS;
