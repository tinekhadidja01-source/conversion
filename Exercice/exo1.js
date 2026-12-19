const rl = require('../helper/base')

rl.question("Entrer la designation : ", (rps) => {
    let design = rps;

    rl.question("Entrer le prix unitaire : ", (rps) => {
        let pu = Number(rps);

        rl.question("Entrer la quantite : ", (rps) => {
            let q = Number(rps);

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
        });
    });
});



