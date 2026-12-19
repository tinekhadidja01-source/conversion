const rl=require('../helper/base')

const cent = 100;
const m = 12;
const rchif=/^[0-9]+(\.[0-9]+)?$/;
const chif=/^[0-9]+$/;

rl.question("Entrer le montant du pret : ", (rps) => {
    let montant = Number(rps);

    rl.question("Entrer le taux d'interet annuel : ", (rps) => {
        let taux = Number(rps);

        rl.question("Entrer la duree du pret en annees : ", (rps) => {
            let duree = Number(rps);

            if(rchif.test(montant) && rchif.test(taux ) && chif.test(duree) && duree>0){

            let interets = (montant * taux * duree) / cent;
            let tot = montant + interets;
            let men = tot / (duree * m);

            console.log("Le montant total des interets simples :", interets);
            console.log("Montant total a rembourser :", tot);
            console.log("Montant de la mensualite :", men);

            }else{
                console.log("informations invalide")
            }



            rl.close();
        });
    });
});