const rl = require('../helper/base')
import a from"../helper/base"

const rdes = /^[a-zA-Z\sÀ-ÿ-]+$/;
const rp = /^[0-9]+(\.[0-9]+)?$/;
const rq = /^[0-9]+$/;

function demandesaisie() {
    rl.question("saisir la designation: ", (rps) => {
        let design = rps;

        rl.question("saisir le prix unitaire: ", (rps) => {
            let pu = Number(rps);

            rl.question("saisir la quantité commandée: ", (rps) => {
                let q = rps;

                if (rdes.test(design) && rp.test(pu) && rq.test(q)) {

                    let MHT = pu * q;
                    let MTVA = MHT * 0.18;
                    let MTTC = MHT + MTVA;

                    if (MHT > 100000) {
                        let rem = MHT * 0.05
                    } else {
                        rem = 0
                    }

                    let Mfinal = MTTC - rem;

                    console.log("Facture :", design);
                    console.log("Montant hors taxe :", MHT);
                    console.log("Montant TVA :", MTVA);
                    console.log("Montant TTC :", MTTC);
                    console.log("La remise :", rem);
                    console.log("Montant final a payer :", Mfinal);
                    rl.close();
                } else {
                    console.log("Informations invalides : veuillez saisir des infromations valides \n");
                    demandesaisie();
                }




            });

        });

    });
}
demandesaisie();




