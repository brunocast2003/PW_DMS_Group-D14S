# Come avviare tutto da 0
## step preliminari APOC
1. abilitare il plugin APOC sul DB neo4j  
2. inserire nella cartella /import delle risorse del DB i 4 file json delle collezioni esportate da MongoDB (i file sample)  
3. aggiungere nella cartella /conf delle risorse del DB un file "apoc.conf" contenente lo script "apoc.import.file.enabled=true"  
4. modificare nel file "neo4j.conf" le righe come segue:  
- server.memory.heap.initial_size=2G  
- server.memory.heap.max_size=4G  
  
questo permette di aumentare la potenza di calcolo delle query  

## import dati
1. eseguire le query in /schema/constraints.cql  
2. eseguire le query in /import/collections_import.cql  

## test query di workload
- eseguire tutte le queries presenti in /queries per testare ed interrogare a dovere il DB neo4j. OP1 è l'unica operazione di scrittura, mentre OP2-OP7 sono di lettura  

## consultazione prestazioni
- consultare i log presenti in /profile dove sono raccolti gli output del comando PROFILE eseguiti prima e dopo l'introduzione degli indici secondari per confrontare db hits, rows e tempi di risposta  
  
in /mongodb sono presenti script da poter eseguire tramite mongosh sul DB mongodb originale per verificare l'equivalenza dei risultati e confrontare il divario prestazionale sugli attraversamenti multi-hop di neo4j rispetto al database documentale mongodb