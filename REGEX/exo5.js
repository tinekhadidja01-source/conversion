const rl = require('../helper/base')

const rlib=/^[a-zA-Z0-9\sÀ-ÿ-]+$/;
const rprix=/^[0-9]+(\.[0-9]+)?$/;
const rQ=/^[0-9]+$/;

rl.question("Entrer le libelle du produit 1 : ", (rps) => {
    let l1 = rps;

    rl.question("Entrer le prix unitaire : ", (rps) => {
        let prix1 = Number(rps);

        rl.question("Entrer la quantite disponible en stock : ", (rps) => {
            let q1 = Number(rps);

            rl.question("Entrer le libelle du produit 2 : ", (rps) => {
                let l2 = rps;

                rl.question("Entrer le prix unitaire : ", (rps) => {
                    let prix2 = Number(rps);

                    rl.question("Entrer la quantite disponible : ", (rps) => {
                        let q2 = Number(rps);

                        rl.question("Entrer le libelle du produit 3 : ", (rps) => {
                            let l3 = rps;

                            rl.question("Entrer le prix unitaire : ", (rps) => {
                                let prix3 = Number(rps);

                                rl.question("Entrer la quantite disponible : ", (rps) => {
                                    let q3 = Number(rps);

                                    if (rlib.test(l1) && rprix.test(prix1) && rQ.test(q1) &&
                                        rlib.test(l2) && rprix.test(prix2) && rQ.test(q2) &&
                                        rlib.test(l3) && rprix.test(prix3) && rQ.test(q3) ) {
                                            
                                        let val1 = prix1 * q1;
                                        let val2 = prix2 * q2;
                                        let val3 = prix3 * q3;
                                        let val_tot = val1 + val2 + val3;
                                        let q_tot = q1 + q2 + q3;
                                        let p_moy = (prix1 + prix2 + prix3) / 3;

                                        console.log("Valeur du stock produit 1 :", val1);
                                        console.log("Valeur du stock produit 2 :", val2);
                                        console.log("Valeur du stock produit 3 :", val3);
                                        console.log("Valeur totale du stock :", val_tot);
                                        console.log("Quantite totale des produits :", q_tot);
                                        console.log("Prix moyen des trois produits :", p_moy);
                                        console.log("Produit 1 :", l1, ":", val1);
                                        console.log("Produit 2 :", l2, ":", val2);
                                        console.log("Produit 3 :", l3, ":", val3);

                                    } else {
                                        console.log("informations invalide")
                                    }

                                    rl.close();
                                });
                            });
                        });
                    });
                });
            });
        });
    });
});
