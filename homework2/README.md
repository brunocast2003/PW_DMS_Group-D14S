# Homework 2 – Neo4j (D14S unificato)

Obiettivo: unire i due progetti MongoDB di HW1 — **Here we Go** (players/clubs/mercato) e **McTominay** (matches/eventi) — in un unico modello a grafo Neo4j e confrontarli.

## Struttura repo

```
homework1/
├── Here we Go/     # consegna HW1 sottogruppo 9 (invariata)
└── McTominay/      # consegna HW1 sottogruppo 8 (invariata)
homework2/          # lavoro unificato Neo4j (questa cartella)
├── RELAZIONE_HW2.md
├── mongodb/        # eventuali query Mongo nuove/modificate
└── neo4j/
    ├── import/
    ├── schema/
    ├── queries/
    └── profile/
```

## Come eseguire da zero (in ordine)

Da completare dopo import e query:

1. Prerequisiti Neo4j / MongoDB
2. Import grafo unificato (`neo4j/import/`) da dati Here we Go + McTominay
3. Vincoli e indici (`neo4j/schema/`)
4. Query Cypher (`neo4j/queries/`) + PROFILE (`neo4j/profile/`)
5. Eventuali query MongoDB aggiuntive (`mongodb/`)
