# Relazione HW2 – D14S (Here we Go + McTominay)

Componenti: [nome cognome, matricola]

## 1. Workload esteso

Dominio unificato: anagrafica/mercato calciatori e club (**Here we Go**) + partite/eventi (**McTominay**), collegati da `player_id` / `club_id`.

| ID | Operazione | Tipo (R/W) | Frequenza stimata | Campi di filtro/ordinamento | Motivazione della stima (1 riga) |
|----|------------|------------|-------------------|-----------------------------|----------------------------------|
| OP1 | Cercare i trasferimenti di un giocatore (da HW1 Here we Go) | R | Alta | `_id` giocatore; ordinamento su data trasferimento | Consultata più volte al giorno in scouting/analisi carriera. |
| OP2 | Top peak valuation dei giocatori di un club (da HW1 Here we Go) | R | Media | `club_id`; sort `peak_valuation_eur` DESC | Usata più volte a settimana per individuare i pezzi pregiati di una rosa. |
| OP-M1 | Partite di un club in una stagione con risultato (da HW1 McTominay) | R | Alta | `club_id`, `season`; ordinamento su `date` | Consultazione frequente di risultati e calendario per analisi di forma. |
| OP-M2 | Eventi (gol/assist) di un giocatore nelle partite (da HW1 McTominay) | R | Media | `player_id`, `event_type`; ordinamento su `date`/`minute` | Usata periodicamente per profilo prestazionale oltre al solo mercato. |
| OP9 | Raccomandazione unificata: chi ha giocato *in partita* con X ha anche cambiato club verso… | R | Media | `player_id`; path Player–Match–Player–Club/Transfer | Pattern grafo tipico sul dataset unito; utile in scouting settimanale. |
| OP10 | Cammino minimo tra due giocatori via club **e/o** partite (`shortestPath` / `*1..n`) | R | Bassa | due `player_id`; relazioni transfer/club/match | Analisi esplorativa di connessioni di carriera e campo, usata di rado. |
| OP11 | Attraversamento ≥3 livelli: Player → Match → Club → Competition (o Player → Club → Match → Player) | R | Media | `player_id` / `club_id` / `competition_id` | Query tipica del modello unito (mercato + partite), cadenza settimanale. |
| OP8 | Aggregazione: fee medie trasferimenti per stagione **oppure** gol medi per club/stagione (da HW1, da riscrivere in Cypher) | R | Media | `season`, fee/`event_type` | Report periodico di mercato o rendimento, non operativo sul singolo click. |

## 2. Modellazione a grafo (max 120 parole per elemento)

Diagramma: [file]

<!-- Ripetere la scheda seguente per ogni elemento del dominio. -->

Elemento del dominio 1 (es. Prodotto – Categoria):

Scelta (nodo / relazione / proprietà / label):

Alternativa scartata:

Operazioni che motivano la scelta:

Rischio al crescere dei dati (supernodi):

-------------------------------------------

Corrispondenza tra i modelli:

| Elemento MongoDB | Elemento Neo4j | Cosa cambia |
|------------------|----------------|-------------|
| | | |

## 3. Import (max 100 parole)

| Nodo/relazione | Numero di nodi/relazioni |
|----------------|--------------------------|
| | |

Eventuali trasformazioni e dati persi o duplicati:

## 4. Vincoli e indici

Vincoli definiti:

Cosa garantiva $jsonSchema e ora non è più garantito, e come lo si compensa:

| Indice | OP che lo usano | Neo4j Operatore prima → dopo | db hits prima → dopo | ms prima → dopo | File PROFILE |
|--------|-----------------|------------------------------|----------------------|-----------------|--------------|
| | | | | | |

## 5. Query in Cypher

| OP | File MongoDB | File Cypher | Più semplice da scrivere e perché (1 riga) |
|----|--------------|-------------|--------------------------------------------|
| | | | |

## 6. Analisi comparativa (max 600 parole)

### Somiglianze

### Differenze

### Esempi

### Vantaggi e limiti

### Prestazioni delle query

### Un'idea diffusa smentita o ridimensionata dai nostri dati

## 7. Riflessione critica e uso dell'AI (max 250 parole)

Parti in cui è stata usata l'AI:

Un suggerimento rifiutato e perché:

Cosa cambieremmo nel modello MongoDB dell'homework 1:
