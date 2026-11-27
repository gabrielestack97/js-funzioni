// Traccia 07 · I giorni del mese
// La consegna è nel README, alla voce "07 · I giorni del mese".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama?
  contaGiorniDelMese
  Di quali dati ha bisogno?
  la funzione riceve il numero del meseda 1 a 12
  Deve restituire qualcosa?
  restituisce il numero dei giorni
  Di che tipo?
  number

  STEPS
  1 - se il mese é minore di 1 o maggiore di 12 restituisco 0
  2 -
  3 -
*/

// # La funzione

function contaGiorniDelMese(numeroDelMese) {
  if (numeroDelMese < 1 || numeroDelMese > 12)
    return 0;

  const numeroDeiGiorni = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
  return numeroDeiGiorni[numeroDelMese - 1]

}
// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

console.log(`Giorni: ${contaGiorniDelMese(1)}`)
console.log(`Giorni: ${contaGiorniDelMese(2)}`)
console.log(`Giorni: ${contaGiorniDelMese(4)}`)
console.log(`Giorni: ${contaGiorniDelMese(8)}`)
console.log(`Giorni: ${contaGiorniDelMese(11)}`)
console.log(`Giorni: ${contaGiorniDelMese(12)}`)
console.log(`Giorni: ${contaGiorniDelMese(0)}`)
console.log(`Giorni: ${contaGiorniDelMese(13)}`)