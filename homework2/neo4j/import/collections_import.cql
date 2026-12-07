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

// == events ==
CALL apoc.load.json("file:///matches.json") YIELD value
CALL (value) {
  MATCH (m:Match {game_id: toInteger(value.game_id)})
  SET m.date = CASE WHEN apoc.meta.cypher.type(value.date) = 'MAP' THEN value.date.`$date` ELSE value.date END,
      m.competition_type = value.competition_type
  WITH m, value
  UNWIND [e IN coalesce(value.events, []) WHERE e.player_id IS NOT NULL AND e.game_event_id IS NOT NULL] AS e
  MERGE (p:Player {player_id: toInteger(e.player_id)})
  MERGE (p)-[ev:EVENT_IN {game_event_id: e.game_event_id}]->(m)
  SET ev.minute = toInteger(e.minute),
      ev.type = e.type,
      ev.club_id = toInteger(e.club_id),
      ev.description = e.description,
      ev.player_assist_id = toInteger(e.player_assist_id),
      ev.player_in_id = toInteger(e.player_in_id)
} IN TRANSACTIONS OF 5000 ROWS;

// Arricchimento Player (contract_expires, height_in_cm, foot, citizenship)
CALL apoc.load.json("file:///players.json") YIELD value
CALL (value) {
  MATCH (p:Player {player_id: toInteger(value._id)})
  SET p.contract_expires = value.profile.contract_expires,
      p.height_in_cm = toInteger(value.bio.height_in_cm),
      p.foot = value.bio.foot,
      p.citizenship = value.bio.citizenship
} IN TRANSACTIONS OF 5000 ROWS;

// Arricchimento Club (squad_stats e coordinate stadio)
CALL apoc.load.json("file:///clubs.json") YIELD value
CALL (value) {
  MATCH (c:Club {club_id: toInteger(value._id)})
  SET c.net_transfer_record = value.net_transfer_record,
      c.squad_size = toInteger(value.squad_stats.squad_size),
      c.average_age = toFloat(value.squad_stats.average_age),
      c.foreigners_percentage = toFloat(value.squad_stats.foreigners_percentage),
      c.longitude = toFloat(value.stadium.location.coordinates[0]),
      c.latitude = toFloat(value.stadium.location.coordinates[1])
} IN TRANSACTIONS OF 5000 ROWS;

// == transfer value ==
CALL apoc.load.json("file:///players.json") YIELD value
CALL (value) {
  MATCH (p:Player {player_id: toInteger(value._id)})
  UNWIND [mv IN coalesce(value.market_valuations, []) WHERE mv.club_id IS NOT NULL] AS mv
  MERGE (c:Club {club_id: toInteger(mv.club_id)})
  MERGE (p)-[v:VALUED_AT {date: coalesce(mv.date, 'unknown')}]->(c)
  SET v.value_eur = toInteger(mv.value_eur)
} IN TRANSACTIONS OF 5000 ROWS;

// == Estrai gli stadi dai Club e crea (Club)-[:HAS_STADIUM]->(Stadium): ==
MATCH (c:Club)
WHERE c.stadium_name IS NOT NULL AND trim(c.stadium_name) <> ''
MERGE (s:Stadium {name: trim(c.stadium_name)})
ON CREATE SET s.capacity = c.stadium_capacity,
              s.latitude = c.latitude,
              s.longitude = c.longitude
MERGE (c)-[:HAS_STADIUM]->(s)
REMOVE c.stadium_name, c.stadium_capacity, c.latitude, c.longitude;

// == Collega tutte le Match al rispettivo (:Stadium) con (Match)-[:PLAYED_AT]->(Stadium):(Usiamo IN TRANSACTIONS perché ci sono quasi 89.000 partite). ==
MATCH (m:Match)
WHERE m.stadium IS NOT NULL AND trim(m.stadium) <> ''
CALL (m) {
  MERGE (s:Stadium {name: trim(m.stadium)})
  MERGE (m)-[:PLAYED_AT]->(s)
  REMOVE m.stadium
} IN TRANSACTIONS OF 5000 ROWS;

// == completa player
CALL apoc.load.json("file:///players.json") YIELD value
CALL (value) {
  MATCH (p:Player {player_id: toInteger(value._id)})
  SET p.first_name = value.bio.first_name,
      p.last_name = value.bio.last_name,
      p.city_of_birth = value.bio.city_of_birth,
      p.birth_longitude = toFloat(value.bio.birth_city_location.coordinates[0]),
      p.birth_latitude = toFloat(value.bio.birth_city_location.coordinates[1])
  WITH p, value
  UNWIND [t IN coalesce(value.transfers_history, []) WHERE t.to_club_id IS NOT NULL] AS t
  MATCH (p)-[tr:TRANSFERRED_TO {
    date: coalesce(t.date, 'unknown'),
    season: coalesce(t.season, 'unknown')
  }]->(toClub:Club {club_id: toInteger(t.to_club_id)})
  SET tr.from_club_id = toInteger(t.from_club_id),
      tr.valuation_at_transfer_eur = toInteger(t.valuation_at_transfer_eur)
} IN TRANSACTIONS OF 5000 ROWS;

// completa match
CALL apoc.load.json("file:///matches.json") YIELD value
CALL (value) {
  MATCH (m:Match {game_id: toInteger(value.game_id)})
  SET m.referee = value.referee,
      m.url = value.url
  WITH m, value
  MATCH (hc:Club {club_id: toInteger(value.home_club.club_id)})-[hr:HOME_TEAM]->(m)
  SET hr.goals = toInteger(value.home_club.goals),
      hr.manager_name = value.home_club.manager_name,
      hr.formation = value.home_club.formation
  WITH m, value
  MATCH (ac:Club {club_id: toInteger(value.away_club.club_id)})-[ar:AWAY_TEAM]->(m)
  SET ar.goals = toInteger(value.away_club.goals),
      ar.manager_name = value.away_club.manager_name,
      ar.formation = value.away_club.formation
} IN TRANSACTIONS OF 5000 ROWS;

// completa clubs
CALL apoc.load.json("file:///clubs.json") YIELD value
CALL (value) {
  MATCH (c:Club {club_id: toInteger(value._id)})
  SET c.foreigners_number = toInteger(value.squad_stats.foreigners_number),
      c.national_team_players = toInteger(value.squad_stats.national_team_players)
  WITH c, value
  OPTIONAL MATCH (c)-[:HAS_STADIUM]->(s:Stadium)
  FOREACH (_ IN CASE WHEN s IS NOT NULL THEN [1] ELSE [] END |
    SET s.longitude = toFloat(value.stadium.location.coordinates[0]),
        s.latitude = toFloat(value.stadium.location.coordinates[1])
  )
} IN TRANSACTIONS OF 5000 ROWS;