const rl=require('../helper/base')

const euro = 655.957;
const dollar = 600;
const part1 = 0.50;
const part2 = 0.30;
const part3 = 0.20;

rl.question("Entrer le montant en FCFA : ", (rps1) => {

    let m = Number(rps1);

    let euros = m / euro;
    let dollars = m / dollar;
    let pers1 = m * part1;
    let pers2 = m * part2;
    let pers3 = m * part3;
    let tot = pers1 + pers2 + pers3;

    console.log("Montant en euros :", euros);
    console.log("En dollars :", dollars);
    console.log("Montant recu par la 1ere personne :", pers1);
    console.log("Montant recu par la deuxieme personne :", pers2);
    console.log("Montant recu par la 3eme personne :", pers3);
    console.log("Montant total reparti :", tot);

    rl.close();
});
