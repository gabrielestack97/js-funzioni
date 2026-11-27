// Traccia 01 · Lo stato della spedizione
// La consegna è nel README, alla voce "01 · Lo stato della spedizione".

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

//traccia 1 - "Lo stato della spedizione"

/* LE QUATTRO DOMANDE (una risposta per ogni funzione)
Come si chiama? -> trovaStatoSpedizione
di quali dati ha bsogno? del codiceStato
(un numero - valori ammessi: 1 (In elaborazione), 2 (In transito), 3 (Consegnato), altri numeri (Stato sconosciuto)
Deve restituire qualcosa? restituisce lo stato
(stringa - valori ammessi: "In elaborazione", "In transito", "Consegnato", "Stato sconosciuto")
Di che tipo? Stringa (Testo)
STEPS ALGORITMO
1- dichiaro ;a funzione trovaStatoSpedizione che ha come parametri: codiceStato
2- dentro la funzione controllo il codiceStato
SE codiceStato é = 1 restituisco "In elaborazione"
ALTRIMENTI SE codiceStato é = 2 restituisco "In transito"
ALTRIMENTI SE codiceStato é = 3 restituisco "Consegnato"
ALTRIMENTI restituisco "Stato sconosciuto"
3- fine funzione */

function trovaStatoSpedizione(codiceStato) {
  if (codiceStato == 1) {
    return "In elaborazione";

  } else if (codiceStato == 2) {
    return "spedito";

  } else if (codiceStato == 3) {
    return "Consegnato";

  } else {
    return "Stato sconosciuto";
  }
}
console.log(trovaStatoSpedizione(1)); // Output: "In elaborazione"
console.log(trovaStatoSpedizione(2)); // Output: "In transito"
console.log(trovaStatoSpedizione(3)); // Output: "Consegnato"
console.log(trovaStatoSpedizione(4)); // Output: "Stato sconosciuto"
