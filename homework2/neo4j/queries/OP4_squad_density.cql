// OP4 in Cypher, confronto densità di stadi e quindi di squadre in territori diversi
UNWIND [
  {nome: "Area Milano", lat: 45.4642, lon: 9.1900, raggio_km: 60},
  {nome: "Area Roma",   lat: 41.9028, lon: 12.4964, raggio_km: 60},
  {nome: "Area Napoli", lat: 40.8518, lon: 14.2681, raggio_km: 60}
] AS area
MATCH (c:Club)-[:HAS_STADIUM]->(s:Stadium)
WHERE s.latitude IS NOT NULL AND s.longitude IS NOT NULL
  AND point.distance(
        point({latitude: s.latitude, longitude: s.longitude}),
        point({latitude: area.lat, longitude: area.lon})
      ) <= area.raggio_km * 1000
RETURN area.nome AS territorio,
       count(DISTINCT c) AS numero_squadre,
       collect(DISTINCT c.name) AS elenco_squadre
ORDER BY numero_squadre DESC;

// risultato
//╒═════════════╤══════════════╤════════════════════════════════════════════════════════════════════════════════════════════════════╕
//│territorio   │numero_squadre│elenco_squadre                                                                                      │
//╞═════════════╪══════════════╪════════════════════════════════════════════════════════════════════════════════════════════════════╡
//│"Area Milano"│19            │["Como 1907", "Inter Milan", "AC Monza", "AC Milan", "Atalanta BC", "Varese Calcio", "UC AlbinoLeffe│
//│             │              │", "US Pergolettese 1932", "Inter Milan Primavera", "Calcio Lecco 1912", "AC Milan Primavera", "Atal│
//│             │              │anta Primavera", "AC Crema 1908", "AC Renate", "US Folgore Caratese", "Atalanta U23", "Inter U23", "│
//│             │              │AS Giana Erminio", "Inter Under 17"]                                                                │
//├─────────────┼──────────────┼────────────────────────────────────────────────────────────────────────────────────────────────────┤
//│"Area Napoli"│12            │["AA Argentinos Juniors", "Benevento Calcio", "SSC Napoli", "US Salernitana 1919", "US Avellino 1912│
//│             │              │", "LR Vicenza", "Casertana FC", "US Savoia 1908", "SS Juve Stabia", "Cavese 1919", "Giugliano Calci│
//│             │              │o 1928", "Napoli Primavera"]                                                                        │
//├─────────────┼──────────────┼────────────────────────────────────────────────────────────────────────────────────────────────────┤
//│"Area Roma"  │8             │["AS Roma", "SS Lazio", "AS Lodigiani Calcio 1972", "AS Ostiamare Lido Calcio", "Aprilia Calcio", "R│
//│             │              │oma U20", "Latina Calcio 1932", "Guidonia Montecelio 1937 FC"]                                      │
//└─────────────┴──────────────┴────────────────────────────────────────────────────────────────────────────────────────────────────┘
//
