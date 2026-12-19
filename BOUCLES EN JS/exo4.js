// const rl = require("../helper/base");
// // 1er methode sans boucle while et sans readline sync 
// N = parseInt(rls.question("Entrez un nombre compris entre 10 et 20 : "));
// rl.on("line", (rps) => {
//   const N = Number(rps);

//   if (N < 10) {
//     console.log("Veuillez saisir un nombre superieur a 10! réessayer :");
//   } else if (N > 20) {
//     console.log("Veuillez saisir un nombre inferieur a 20! réessayer :");
//   } else {
//     console.log("Le nombre", N, "convient");
//     rl.close();
//   }
// });



// ===============2iem methode avec while

// const rls = require('readline-sync')

// let N = parseInt(rls.question("Entrer un nombre compris entre 10 et 20 : "), 10)
// while (N < 10 || N > 20 || isNaN(N)) {
//     if (N < 10 ) {
//         console.log("Plus grand");
//     }else if (N > 20 ) {
//         console.log("Plus petit");
//     }

//     N = parseInt(rls.question("Bindatal  :  "), 10)

    
// }

// console.log("Le nombre", N, "convient");

 

//  ============3iem methode

const rls = require('readline-sync')
let N ;

do {
     N = parseInt(rls.question("Entrer un nombre compris entre 10 et 20 : "), 10) 
    if (N < 10 ) {
        console.log("Plus grand");
    }else if (N > 20 ){
        console.log("Plus petit");
    }
} while (N < 10 || N > 20 || isNaN(N));
console.log("Le nombre", N, "convient");






