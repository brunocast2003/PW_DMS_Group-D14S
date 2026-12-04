// OP8 – Aggregazione: fee medie dei trasferimenti per stagione (da HW1 Pipeline B)
MATCH (:Player)-[t:TRANSFERRED_TO]->(:Club)
WHERE t.fee_eur IS NOT NULL AND t.fee_eur > 0 AND t.season IS NOT NULL
WITH t.season AS season, count(*) AS n_transfers,
     avg(t.fee_eur) AS avg_fee, max(t.fee_eur) AS max_fee
RETURN season, n_transfers, avg_fee, max_fee
ORDER BY avg_fee DESC
LIMIT 10;
