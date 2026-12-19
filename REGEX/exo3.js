const rl=require('../helper/base')

const rnom=/^[a-zA-Z\sÀ-ÿ-]+$/;
const rargent=/^[0-9]+(\.[0-9]+)?$/;

rl.question("Entrer le nom : ", (rps) => {
    let nom = rps;

    rl.question("Entrer le solde initial : ", (rps) => {
        let solde_ini = Number(rps);

        rl.question("Entrer le montant d'un depot : ", (rps) => {
            let depot = Number(rps);

            rl.question("Entrer le montant du retrait : ", (rps) => {
                let retrait = Number(rps);

                if( rnom.test(nom) && rargent.test(solde_ini) && rargent.test(depot) && rargent.test(retrait) ){
                let n_solde = solde_ini + depot;
                let s_final = n_solde - retrait;
                let tot_op = depot + retrait;
                let m_op = tot_op / 2;

                console.log("Nom :", nom);
                console.log("Nouveau solde apres depot :", n_solde);
                console.log("Solde final apres retrait :", s_final);
                console.log("Montant total des operations :", tot_op);
                console.log("Moyenne des deux operations :", m_op);

                }else{
                    console.log("Erreur: les informations sont invalide: \n")
                }

                rl.close();
            });
        });
    });
});