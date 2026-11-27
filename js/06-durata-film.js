// Traccia 06 · La durata del film
// La consegna è nel README, alla voce "06 · La durata del film".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama?
  formattaDurata
  Di quali dati ha bisogno?
  minutiTotali
  Deve restituire qualcosa?
  deve restituire quanto dura il film in un unica string tra numeri e lettere
  Di che tipo?
  string

  STEPS
  1 -divido i minuti totali per 60 e arrotondo verso il basso
  2 -calcolo il resto della divisione dei minuti totali per 60
  3 -quando le ore sono 0 la funzione restituisce solo minuti
  4 -quando le ore sono 1 o i minuti sono 1 restituisce il singolare ovvero ora o minuto
*/

// # La funzione

function formattaDurata(minutiTotali) {

  const oreIntere = Math.floor(minutiTotali / 60)
  const minutiRimasti = (minutiTotali % 60)
  let parolaOre = "ore"

  if (minutiTotali < 60)
    return `${minutiRimasti} minuti`;

  if (oreIntere === 1) {
    parolaOre = "ora"
  }

  oreIntere === 1 ? parolaOre = "ora" : parolaOre = "ore"; //if ternaria

  if (minutiRimasti === 0)
    return `${oreIntere} ${parolaOre}`;

  return `${oreIntere} ${oreIntere > 1 ? "ore" : "ora"}`

  return `${oreIntere} ${parolaOre} e ${minutiRimasti} minuti`;

  let vitaGiocatore = 100;
  let tipoColpo = "prova";

  const valoreDanno = CalcolaDanno("magic");

  if (vitaGiocatore > 0) {
    vitaGiocatore -= valoreDanno;
  }

}
let moltiplicatoreDanno = 2;
const dannoBase = 5;
let valoreDannoArmaFisica = 5;

const DanniArmi = [5, 10, 20, 30, 5];
const DannoArmaEquipaggiata = DanniArmi[2];
function CalcolaDanno(tipoDanno) {

  switch (tipoDanno) {
    case "melee":
      return (dannoBase + valoreDannoArmaFisica) * moltiplicatoreDanno;
    case "magic":
      return 20 * moltiplicatoreDanno;
    default:
      return 5;
  }
}

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

console.log(`Tempo: ${formattaDurata(148)}`)
console.log(`Tempo: ${formattaDurata(95)}`)
console.log(`Tempo: ${formattaDurata(120)}`)
console.log(`Tempo: ${formattaDurata(60)}`)
console.log(`Tempo: ${formattaDurata(45)}`)
console.log(`Tempo: ${formattaDurata(0)}`)