const rl = require('../helper/base')

const major = 0.15;
const retenue = 0.05;
const heuresnorm = 173;
const rnom=/^[a-zA-Z\sÀ-ÿ-]+$/;
const rchif=/^[0-9]+(\.[0-9]+)?$/;

rl.question("Entrer le nom : ", (rps) => {
    let nom = rps;

    rl.question("Entrer le prenom : ", (rps) => {
        let prenom = rps;

        rl.question("Entrer le nombre d'heures travaillees : ", (rps) => {
            let heures = Number(rps);

            rl.question("Entrer le tarif horaire : ", (rps) => {
                let tarif_ho = Number(rps);

                if (rnom.test(nom) && rnom.test(prenom) && rchif.test(heures) && rchif.test(tarif_ho) ) {
                    let sal_b = heures * tarif_ho;
                    let h_sup = heures - heuresnorm;
                    let m_sup = h_sup * tarif_ho * major;
                    let s_brut = sal_b + m_sup;
                    let m_retenue = s_brut * retenue;
                    let sal_net = s_brut - m_retenue;

                    console.log("Nom :", nom);
                    console.log("Prenom :", prenom);
                    console.log("Salaire de base :", sal_b);
                    console.log("Montant des heures supplementaires :", m_sup);
                    console.log("Salaire brut :", s_brut);
                    console.log("Montant retenue :", m_retenue);
                    console.log("Salaire net a payer :", sal_net);
                } else {
                    console.log("informations invalide")
                }


                rl.close();
            });
        });
    });
});