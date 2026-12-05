// ==== clubs ====
CALL apoc.load.json("file:///clubs.json") YIELD value
CALL (value) {
  MERGE (c:Club {club_id: toInteger(value._id)})
  SET c.name = value.name,
      c.competition_id = value.competition_id,
      c.current_coach = value.current_coach,
      c.market_value_eur = toInteger(value.market_value_eur),
      c.stadium_name = value.stadium.name,
      c.stadium_capacity = toInteger(value.stadium.capacity)
} IN TRANSACTIONS OF 5000 ROWS;

// ==== players ====
CALL apoc.load.json("file:///players.json") YIELD value
CALL (value) {
  MERGE (p:Player {player_id: toInteger(value._id)})
  SET p.full_name = value.full_name,
      p.date_of_birth = value.bio.date_of_birth,
      p.country_of_birth = value.bio.country_of_birth,
      p.position = value.profile.position,
      p.sub_position = value.profile.sub_position,
      p.peak_valuation_eur = toInteger(value.profile.peak_valuation_eur)
  WITH p, value
  FOREACH (_ IN CASE WHEN value.profile.club_id IS NOT NULL THEN [1] ELSE [] END |
    MERGE (curr:Club {club_id: toInteger(value.profile.club_id)})
    ON CREATE SET curr.name = value.profile.club_name
    MERGE (p)-[:PLAYS_FOR]->(curr)
  )
  WITH p, value
  UNWIND [t IN coalesce(value.transfers_history, []) WHERE t.to_club_id IS NOT NULL] AS t
  MERGE (toClub:Club {club_id: toInteger(t.to_club_id)})
  ON CREATE SET toClub.name = t.to_club_name
  MERGE (p)-[tr:TRANSFERRED_TO {
    date: coalesce(t.date, 'unknown'),
    season: coalesce(t.season, 'unknown')
  }]->(toClub)
  SET tr.fee_eur = toInteger(t.fee_eur),
      tr.from_club_name = t.from_club_name
} IN TRANSACTIONS OF 5000 ROWS;

// ==== matches ====
CALL apoc.load.json("file:///matches.json") YIELD value
CALL (value) {
  MERGE (m:Match {game_id: toInteger(value.game_id)})
  SET m.competition_id = value.competition_id,
      m.season = toInteger(value.season),
      m.round = value.round,
      m.stadium = value.stadium,
      m.attendance = toInteger(value.attendance),
      m.home_goals = toInteger(value.home_club.goals),
      m.away_goals = toInteger(value.away_club.goals)
  WITH m, value
  MERGE (hc:Club {club_id: toInteger(value.home_club.club_id)})
  ON CREATE SET hc.name = value.home_club.name
  MERGE (hc)-[:HOME_TEAM]->(m)
  WITH m, value
  MERGE (ac:Club {club_id: toInteger(value.away_club.club_id)})
  ON CREATE SET ac.name = value.away_club.name
  MERGE (ac)-[:AWAY_TEAM]->(m)
} IN TRANSACTIONS OF 10000 ROWS;

// ==== player_stats ====
CALL apoc.load.json("file:///player_stats.json") YIELD value
CALL (value) {
  MERGE (p:Player {player_id: toInteger(value.player_id)})
  ON CREATE SET p.full_name = value.player_name
  MERGE (m:Match {game_id: toInteger(value.game_id)})
  CREATE (p)-[r:PLAYED_IN {
    club_id: toInteger(value.club_id),
    minutes_played: toInteger(value.minutes_played),
    goals: toInteger(value.goals),
    assists: toInteger(value.assists),
    yellow_cards: toInteger(value.yellow_cards),
    red_cards: toInteger(value.red_cards)
  }]->(m)
} IN TRANSACTIONS OF 15000 ROWS;