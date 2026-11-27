// Traccia 08 · Dal nome al numero del giorno
// La consegna è nel README, alla voce "08 · Dal nome al numero del giorno".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama?
  trovaNumeroGiorno
  Di quali dati ha bisogno?
  il nome del giorno da cercare
  Deve restituire qualcosa?
  restituisce il numero del giorno oppure 0
  Di che tipo?
 number

  STEPS
  1 - mettere i giorni da lunedi a domenica
  2 - confronto il giorno del elenco con il nome cercato
  3 - Se arrivo alla fine dell’elenco senza trovare il nome, restituisco 0
*/

// # La funzione

function trovaNumeroGiorno(nomeGiorno) {
  const giorniDellaSettimana = ["Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato", "Domenica"]
  for (let i = 0; i < 7; i++) {
    const giornoCorrente = giorniDellaSettimana[i]
    if (giornoCorrente === nomeGiorno) {
      return i + 1;
    }
  }
  return 0;
}
// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

console.log(`Lunedì: ${trovaNumeroGiorno("Lunedì")}`)
console.log(`Mercoledì: ${trovaNumeroGiorno("Mercoledì")}`)
console.log(`Domenica: ${trovaNumeroGiorno("Domenica")}`)
console.log(`lunedì: ${trovaNumeroGiorno("lunedì")}`)
console.log(`mercoledì: ${trovaNumeroGiorno("mercoledì")}`)
console.log(`domenica: ${trovaNumeroGiorno("domenica")}`)
console.log(`Lunedi: ${trovaNumeroGiorno("Lunedi")}`)
console.log(`Pippo: ${trovaNumeroGiorno("Pippo")}`)