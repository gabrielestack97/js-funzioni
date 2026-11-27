// Traccia 03 · Lo scritto vale doppio
// La consegna è nel README, alla voce "03 · Lo scritto vale doppio".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama?
  calcolaMediaPonderata
  Di quali dati ha bisogno?
  voto degli scritti + voto dell'orale
  Deve restituire qualcosa?
  la media ponderata di questi 2 voti
  Di che tipo?
  number

  STEPS
  1 - sommo due volte lo scritto e l'orale
  2 - divido la somma per 3
  3 - restituisco la Media
*/

// # La funzione

function calcolaMediaPonderata(votoScritto, votoOrale) {

  const risultatoVoti = votoScritto * 2 + votoOrale
  return risultatoVoti / 3;
}

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

console.log(`Media: ${calcolaMediaPonderata(6, 9).toFixed(1)}`)
console.log(`Media: ${calcolaMediaPonderata(9, 6).toFixed(1)}`)
console.log(`Media: ${calcolaMediaPonderata(8, 6).toFixed(1)}`)
console.log(`Media: ${calcolaMediaPonderata(5, 8).toFixed(1)}`)
console.log(`Media: ${calcolaMediaPonderata(10, 10).toFixed(1)}`)

