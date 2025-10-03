/* ESERCIZIO 1
 Scrivi una funzione di nome "area", che riceve due parametri (l1, l2) e calcola l'area del rettangolo associato.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
const area = function (n1, n2) {
    let areaRettangolo = n1 * n2
    console.log("area rettangolo", areaRettangolo);
    
}

area(8, 10);




/* ESERCIZIO 2
 Scrivi una funzione di nome "crazySum", che riceve due numeri interi come parametri.
 La funzione deve ritornare la somma dei due parametri, ma se il valore dei due parametri è il medesimo deve invece tornare
 la loro somma moltiplicata per tre.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
const crazySum = function(n1, n2){
    let somma = n1 + n2
    if (n1 === n2) {
        console.log(somma *3);        
       return somma * 3;
    } else {
        console.log(somma);
        return somma
        
    }
}

crazySum(8, 8)


/* ESERCIZIO 3
 Scrivi una funzione di nome "crazyDiff" che calcola la differenza assoluta tra un numero fornito come parametro e 19.
 Deve inoltre tornare la differenza assoluta moltiplicata per tre qualora il numero fornito sia maggiore di 19.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
const crazyDiff = function(n1, n2 = 19){
    let differenza = Math.abs(n1 - n2)
    if (n1 > 19) {
        
        
        return differenza * 3
    } else {
        
        return differenza
    }
}

console.log(crazyDiff(21));





/* ESERCIZIO 4
 Scrivi una funzione di nome "boundary" che accetta un numero intero n come parametro, e ritorna true se n è compreso tra 20 e 100 (incluso) oppure
 se n è uguale a 400.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
const boundary = function(n1){
    if (n1 >= 20 && n1 <= 100 || n1 === 400) {
        console.log(true);
        
        return true
    } else {
        console.log(false);
        
        return false
    }
}

boundary(401)



/* ESERCIZIO 5
 Scrivi una funzione di nome "epify" che accetta una stringa come parametro.
 La funzione deve aggiungere la parola "EPICODE" all'inizio della stringa fornita, ma se la stringa fornita comincia già con "EPICODE" allora deve
 ritornare la stringa originale senza alterarla.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
const epify = function(string){
    if (string.startsWith("EPICODE")) {
        return string
    } else {
        return "EPICODE" + string
    }
}

console.log(epify(" è una grande scuola"));
console.log(epify("EPICODE insegna JavaScript"));




/* ESERCIZIO 6
 Scrivi una funzione di nome "check3and7" che accetta un numero positivo come parametro. La funzione deve controllare che il parametro sia un multiplo
 di 3 o di 7. (Suggerimento: usa l'operatore modulo)
*/

/* SCRIVI QUI LA TUA RISPOSTA */
const check3and7 = function(n1){
    if (n1 < 0) {
        console.log("inserisci un numero postivo");
        
        return "inserisci un numero postivo"
    }

    if (n1 % 3 === 0 || n1 % 7 === 0) {
        console.log(n1, " è multiplo di 3 o 7 o entrambi");
        
        return true
    } else {
        console.log(n1, " non è multiplo di 3 o 7");
        
        return false
    }
}

check3and7(8)





/* ESERCIZIO 7
 Scrivi una funzione di nome "reverseString", il cui scopo è invertire una stringa fornita come parametro (es. "EPICODE" --> "EDOCIPE")
*/

/* SCRIVI QUI LA TUA RISPOSTA */
const reverseString = function(string){
    
    return string.split("").reverse().join("")
}

console.log(reverseString("Epicode"));



/* ESERCIZIO 8
 Scrivi una funzione di nome "upperFirst", che riceve come parametro una stringa formata da diverse parole.
 La funzione deve rendere maiuscola la prima lettera di ogni parola contenuta nella stringa.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const upperFirst = function(string){
    const parolaComeArray = string.split(" ")
    for (let i = 0; i < parolaComeArray.length; i++) {
        parolaComeArray[i] = parolaComeArray[i].charAt(0).toUpperCase() + parolaComeArray[i].slice(1)
        
    }
    const risultato = parolaComeArray.join(" ")
    return risultato
}

console.log(upperFirst("Oggi ho imparato ad usare le funzioni in javascript"))


/* ESERCIZIO 9
 Scrivi una funzione di nome "cutString", che riceve come parametro una stringa. La funzione deve creare una nuova stringa senza il primo e l'ultimo carattere
 della stringa originale.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const cutString = function(string){
    if (string.length <= 2) {
        return ""
    } else {
        return string.slice(1, -1)
    }
}

console.log(cutString("ciao come stai"));



/* ESERCIZIO 10
 Scrivi una funzione di nome "giveMeRandom", che accetta come parametro un numero n e ritorna un'array contenente n numeri casuali inclusi tra 0 e 10.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const giveMeRandom = function(n1){
    const arrayNumbers = []
    
    for (let i = 0; i < n1; i++) {
        const random = Math.floor(Math.random()*11)
        arrayNumbers.push(random)
    }
    return arrayNumbers
}

console.log(giveMeRandom(11));
