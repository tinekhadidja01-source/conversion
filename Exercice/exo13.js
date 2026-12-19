const rl=require('../helper/base')

const Maj = 1.15;
const charges = 0.10;

rl.question("Entrer le matricule : ", (rps1) => {
    rl.question("Entrer le nom : ", (rps2) => {
        rl.question("Entrer le prenom : ", (rps3) => {
            rl.question("Entrer le salaire de base : ", (rps4) => {
                rl.question("Entrer le tarif horaire : ", (rps5) => {
                    rl.question("Entrer le nombre d'heures supplementaires : ", (rps6) => {
                        rl.question("Entrer le taux de cotisation : ", (rps7) => {
                            rl.question("Entrer le montant en primes : ", (rps8) => {

                                let matri = rps1;
                                let nom = rps2;
                                let prenom = rps3;
                                let sal_base = Number(rps4);
                                let tarif_ho = Number(rps5);
                                let h_sup = Number(rps6);
                                let taux = Number(rps7);
                                let primes = Number(rps8);

                                let m_sup = h_sup * tarif_ho * Maj;
                                let sal_brut = sal_base + m_sup + primes;
                                let coti = sal_brut * taux / 100;
                                let salaire_net = sal_brut - coti;
                                let p_charges = sal_brut * charges;
                                let cout_tot = sal_brut + p_charges;

                                console.log("Montant des heures supplementaires :", m_sup);
                                console.log("Salaire brut :", sal_brut);
                                console.log("Montant des cotisations sociales :", coti);
                                console.log("Salaire net :", salaire_net);
                                console.log("Cout totale de l'employe :", cout_tot);

                                rl.close();
                            });
                        });
                    });
                });
            });
        });
    });
});
