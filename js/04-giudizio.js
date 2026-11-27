// Traccia 04 · Dal voto al giudizio
// La consegna è nel README, alla voce "04 · Dal voto al giudizio".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama?
  trovaGiudizio
  Di quali dati ha bisogno?
  voti e dei giudizi
  Deve restituire qualcosa?
  Di che tipo?

  STEPS
  1 - se il voto é inferiore a 1 o superiore a 10 deve restituire votoNonValido
  2 -
  3 -
*/

// # La funzione

function trovaGiudizio(voti) {

  if (voti < 1 || voti > 10)
    return "Voto non valido";

  else if (voti < 5)
    return "Gravemente insufficiente";

  else if (voti < 6)
    return "Insufficiente";

  else if (voti < 7)
    return "Sufficiente";

  else if (voti < 8)
    return "Buono"

  else if (voti >= 8)
    return "Ottimo"
}

function calcolaMediaPonderata(votoScritto, votoOrale) {

  const risultatoVoti = votoScritto * 2 + votoOrale
  return risultatoVoti / 3;
}

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

console.log(`Giudizio: ${trovaGiudizio(3)}`)
console.log(`Giudizio: ${trovaGiudizio(4)}`)
console.log(`Giudizio: ${trovaGiudizio(5)}`)
console.log(`Giudizio: ${trovaGiudizio(5.5)}`)
console.log(`Giudizio: ${trovaGiudizio(6)}`)
console.log(`Giudizio: ${trovaGiudizio(7.5)}`)
console.log(`Giudizio: ${trovaGiudizio(8,)}`)
console.log(`Giudizio: ${trovaGiudizio(10)}`)
console.log(`Giudizio: ${trovaGiudizio(0)}`)
console.log(`Giudizio: ${trovaGiudizio(11)}`)
console.log(`Giudizio: ${trovaGiudizio(calcolaMediaPonderata(6, 9))}`)