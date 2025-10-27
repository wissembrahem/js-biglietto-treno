/*

Il programma dovrà chiedere all'utente il numero di chilometri che vuole percorrere e l'età del passeggero (attraverso il prompt).
Sulla base di queste informazioni dovrà calcolare il prezzo totale del viaggio, secondo queste regole:
il prezzo del biglietto è definito in base ai km (0.21 € al km) 
va applicato uno sconto del 20% per i minorenni
va applicato uno sconto del 40% per gli over 65.
L'output del prezzo finale va stampato in forma umana (con massimo due decimali, per indicare centesimi sul prezzo). 
Questo richiederà un minimo di ricerca.

Prima di scrivere il codice impostate il ragionamento nei commenti!
*/



// dichiarizioni di variabili

// const ticketPrice = (0.21 * x)
const rideMetres = prompt('Quanti km vuoi percorrere?');
const userAge = prompt('Quanti anni hai?');
console.log(userAge);
console.log(rideMetres)


// logica

let ticketPrice = rideMetres * 0.21;

if (userAge < 18) { 
    ticketPrice = ticketPrice * 0.8
} else if (userAge > 65) {
    ticketPrice = ticketPrice * 0.6
}

// output
console.log(ticketPrice);