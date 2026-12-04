// OP7 – Giocatori giovani per ruolo, ordinati per valore (da HW1 Here we Go)
MATCH (p:Player)
WHERE p.sub_position = 'Centre-Back'
  AND p.date_of_birth >= '2002-01-01'
RETURN p.full_name AS name, p.date_of_birth AS dob, p.citizenship AS citizenship,
       p.club_id AS club_id, p.peak_valuation_eur AS peak
ORDER BY p.peak_valuation_eur DESC
LIMIT 50;
