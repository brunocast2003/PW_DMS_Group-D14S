// Delete – rimozione giocatore di test
db.players.deleteOne({ _id: 900001 });

/* Risultato del comando
    {
    acknowledged: true,
    deletedCount: 1
    }
*/