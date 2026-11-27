// Traccia 05 · La fascia d'età
// La consegna è nel README, alla voce "05 · La fascia d'età".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama?
  trovaFasciaEta
  Di quali dati ha bisogno?
  etá 
  Deve restituire qualcosa?
  un etichetta
  Di che tipo?
  string

  STEPS
  1 - se riceve un etá negativa, etá non valida
  2 -
  3 -
*/

// # La funzione
function trovaFasciaEta(etá) {
  if (etá < 0)
    return "Età non valida";

  else if (etá < 18)
    return "Minorenne";

  else if (etá < 36)
    return "Giovane Adulto";

  else if (etá < 61)
    return "Adulto";

  else if (etá >= 61)
    return "Senior";
}

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

console.log(`Etichetta: ${trovaFasciaEta(0)}`)
console.log(`Etichetta: ${trovaFasciaEta(17)}`)
console.log(`Etichetta: ${trovaFasciaEta(18)}`)
console.log(`Etichetta: ${trovaFasciaEta(35)}`)
console.log(`Etichetta: ${trovaFasciaEta(36)}`)
console.log(`Etichetta: ${trovaFasciaEta(60)}`)
console.log(`Etichetta: ${trovaFasciaEta(61)}`)
console.log(`Etichetta: ${trovaFasciaEta(-3)}`)
