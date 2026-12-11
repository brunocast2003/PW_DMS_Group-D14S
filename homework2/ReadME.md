# ReadME 
## step per importare i dati
1. abilitare il plugin APOC sul DB neo4j  
2. inserire nella cartella /import delle risorse del DB i 4 file json delle collezioni esportate da MongoDB  
3. aggiungere il file "apoc.conf" contenente lo script "apoc.import.file.enabled=true"  
4. per aumentare la potenza di calcolo delle query, modificare nel file "neo4j.conf" le righe come segue:  
- server.memory.heap.initial_size=2G  
- server.memory.heap.max_size=4G  
5. eseguire prima le query in "constraints.cql" e poi quelle in "collections_import.cql"  
