const rl=require('../helper/base')

rl.question("Entrer le nom : ", (rps) => {
    let nom = rps;

    rl.question("Entrer le solde initial : ", (rps) => {
        let solde_ini = Number(rps);

        rl.question("Entrer le montant d'un depot : ", (rps) => {
            let depot = Number(rps);

            rl.question("Entrer le montant du retrait : ", (rps) => {
                let retrait = Number(rps);

                let n_solde = solde_ini + depot;
                let s_final = n_solde - retrait;
                let tot_op = depot + retrait;
                let m_op = tot_op / 2;

                console.log("Nom :", nom);
                console.log("Nouveau solde apres depot :", n_solde);
                console.log("Solde final apres retrait :", s_final);
                console.log("Montant total des operations :", tot_op);
                console.log("Moyenne des deux operations :", m_op);

                rl.close();
            });
        });
    });
});