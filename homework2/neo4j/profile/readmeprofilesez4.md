# PROFILE — HW2 §4

## Indici

| Tipo | File | OP |
| --- | --- | --- |
| UNIQUE (gruppo) | `../schema/constraints.cql` | OP1, OP3, OP6 |
| Secondari RANGE | `../schema/indexes_secondary.cql` | OP2, OP5, OP7 (+ `club_name`) |

## Procedura

**UNIQUE:** DROP constraint → PROFILE before → CREATE → PROFILE after (OP1, OP3, OP6).

**Secondari:** PROFILE before senza RANGE → eseguire `indexes_secondary.cql` → PROFILE after (OP2, OP5, OP7).

OP4 (geo): baseline / before≈after (nessun RANGE equality sul `point.distance`).

## Risultati misurati

| OP | Prima → Dopo (db hits) | Operatore |
| --- | ---: | --- |
| OP1 | 177924 → 7 | UniqueIndexSeek (`game_id`) |
| OP2 | 209520 → 26411 | IndexSeek (`match_comp_season`) |
| OP3 | 58772 → 508 | UniqueIndexSeek (`club_id`) |
| OP4 | 31347 → 31347 | RelTypeScan + Filter geo |
| OP5 | 7775794 → 615498 | RelIndexSeek (`played_in_club_id`) |
| OP6 | 28516 → 22306 | UniqueIndexSeek (`club_id`) |
| OP7 | 279044 → 54 | MultiNodeIndexSeek (`player_full_name`) |

Audit: `../schema/audit_checks_sez4_jsonSchema.cypher`.
