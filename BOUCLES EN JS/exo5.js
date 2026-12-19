const rl = require('../helper/base')

rl.question("Entrez un nombre entier : ", (reponse) => {
    const N = Number(reponse);
    fact = 1
    for (let i = 1; i <= N; i++) {
        fact *= i;    
    }
    console.log(N,"!=", fact);
    rl.close();
});