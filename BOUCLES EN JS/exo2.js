const rl = require('../helper/base')

rl.question("Entrez un nombre entier : ", (reponse) => {
    const n = Number(reponse);
    console.log("Table de multiplication de", n, "est :")
    for (let i = 1; i <= 10; i++) {
       let N = n * i;
        console.log(n ,"*", i ,"=", N);
    }
    
    rl.close();
});