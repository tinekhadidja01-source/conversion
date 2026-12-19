const rl = require('../helper/base')

rl.question("Entrez un nombre entier positif : ", (rps)=>{
    let N = Number(rps);
    S = 0;
    for(let i = 1; i <= N; i++){
        S += i;
    }
    console.log("La somme de tous les entiers", N ,"est:" , S);
    rl.close();
})