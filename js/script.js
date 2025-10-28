// let x = 1;

// x = x + 1;
// x++;

// ++x;

/**
 * somma tra 5 e x
 * assegnamento al y
 * incremento del x
 * assegnamento a x
 *
 */
// const y = 5 + x++;

/**
 * incremento di x
 * assegnamento a x
 * somma tra 5 e x
 * assegnamento a y
 *
 */

// const y = 5 + ++x;

// console.log(y);
// console.log(x);

// for (let i = 1; i <= 5; i++) {
//   console.log(i);
// }
// console.log("Fine ciclo for");

/**
 * 1. dichiarazione della variabile i e assegnamento del valore iniziale
 * 2. controllo della condizione.
 * Se è true
 * 3. eseguo il codice all'interno delle parentesi graffe
 * 4. incremento la variabile i
 *    ritorno al punto 2
 * Altrimenti
 * passo avanti (fuori dal ciclo for)
 *
 *
 */

// Conto alla rovescia

// for (let i = 5; i >= 1; i--) {
//   console.log(i);
// }

// for (let i = 2; i <= 20; i = i + 2) {
//   console.log(i);
// }

// Qual è il valore finale di somma?
let somma = 0;
for (let i = 1; i <= 3; i++) {
  somma = somma + i;
}
console.log(somma);
