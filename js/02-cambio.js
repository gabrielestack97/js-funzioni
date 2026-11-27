// Traccia 02 · Il cambio in aeroporto
// La consegna è nel README, alla voce "02 · Il cambio in aeroporto".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama?
  Di quali dati ha bisogno?
  Deve restituire qualcosa?
  Di che tipo?

  STEPS
  1 -
  2 -
  3 -
*/

// # La funzione


// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

// la funzione si chiama calcolaDollariRicevuti 1
// deve: 1 ricevere l'importo in euro,2 ricevere il tasso di cambio, 3ricevere la commissione in euro

// step 1: Se l'importo é inferiore o uguale alla commissione ricevi 0 dollari.
// step 2: Sottraggo la commissione dall’importo in euro. Moltiplico gli euro rimasti per il tasso di cambio e restituisco il risultato in dollari.

function calcolaDollariRicevuti(importoEuro, tassoDiCambio, commissioneEuro) {

  if (importoEuro <= commissioneEuro) {
    return 0;
  }

  const euroRimasti = importoEuro - commissioneEuro;
  return euroRimasti * tassoDiCambio;
}
console.log(`100 € diventano ${calcolaDollariRicevuti(100, 1.08, 5).toFixed(2)} $`)
console.log(`250 € diventano ${calcolaDollariRicevuti(250, 1.08, 5).toFixed(2)} $`)
console.log(`5 € diventano ${calcolaDollariRicevuti(5, 1.08, 5).toFixed(2)} $`)
console.log(`100 € diventano ${calcolaDollariRicevuti(100, 1.12, 0).toFixed(2)} $`)
console.log(`100 € diventano ${calcolaDollariRicevuti(100, 5, 1.08).toFixed(2)} $`)
console.log(`3 € diventano ${calcolaDollariRicevuti(3, 1.08, 5).toFixed(2)} $`)
