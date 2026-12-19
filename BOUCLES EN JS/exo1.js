const rl = require('../helper/base')

rl.question("Entrez un nombre entier de départ : ", (reponse) => {
    const n = Number(reponse);
     console.log("Les 10 nombres suivants sont :");
    for (let i = 1; i <= 10; i++) {
       let N = n + i;
        console.log(N);
    }
    
    rl.close();
});
