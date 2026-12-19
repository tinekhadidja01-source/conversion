const rl=require('../helper/base')

rl.question("Entrer le montant de l'investissement : ", (rps1) => {
    
    rl.question("Entrer les depenses mensuelles : ", (rps2) => {
        
        rl.question("Entrer les recettes mensuelles : ", (rps3) => {
            
            rl.question("Entrer la duree de l'activite en mois : ", (rps4) => {

                let inv = Number(rps1);
                let dep = Number(rps2);
                let rec = Number(rps3);
                let duree = Number(rps4);

                let tot_d = dep * duree;
                let tot_r = rec * duree;
                let ben = tot_r - tot_d - inv;
                let ben_moy = ben / duree;
                let ren = (ben / inv) * 100;

                console.log("Totale des depenses :", tot_d);
                console.log("Totale des recettes :", tot_r);
                console.log("Benefice ou perte :", ben);
                console.log("Benefice moyen mensuel :", ben_moy);
                console.log("Taux de rentabilite :", ren, "%");

                rl.close();
            });
        });
    });
});
