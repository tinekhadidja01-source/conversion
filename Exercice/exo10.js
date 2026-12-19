const rl=require('../helper/base')

const taxe = 1000;

rl.question("Entrer le nom du client : ", (rps1) => {
    
    rl.question("Entrer le nombre de nuits : ", (rps2) => {
        
        rl.question("Entrer le prix d'une nuit : ", (rps3) => {
            
            rl.question("Entrer le nombre de personnes supp : ", (rps4) => {
                
                rl.question("Entrer le tarif supp par personne et par nuits : ", (rps5) => {

                    let nom = rps1;
                    let nuits = Number(rps2);
                    let prix_nuit = Number(rps3);
                    let pers = Number(rps4);
                    let tarif_sup = Number(rps5);

                    let cout_n = nuits * prix_nuit;
                    let cout_sup = pers * tarif_sup * nuits;
                    let taxe_s = (pers + 1) * taxe * nuits;
                    let tot = cout_n + cout_sup + taxe_s;
                    let m_pers = tot / (pers + 1);

                    console.log("Cout total des nuits :", cout_n);
                    console.log("Cout personne supplementaire :", cout_sup);
                    console.log("Taxe de sejour :", taxe_s);
                    console.log("Montant total de reservation :", tot);
                    console.log("Montant a payer par personne :", m_pers);

                    rl.close();
                });
            });
        });
    });
});
