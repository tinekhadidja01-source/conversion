const rl=require('../helper/base')

const coef1 = 2;
const coef2 = 4;
const coef3 = 1;

rl.question("Entrer le nom : ", (rps) => {
    let nom = rps;

    rl.question("Entrer le prenom : ", (rps) => {
        let prenom = rps;

        rl.question("Entrer la note de devoir : ", (rps) => {
            let dev = Number(rps);

            rl.question("Entrer la note d'examen : ", (rps) => {
                let exam = Number(rps);

                rl.question("Entrer la note de participation : ", (rps) => {
                    let participation = Number(rps);

                    let somme_c = coef1 + coef2 + coef3;
                    let p_obt = (dev * coef1) + (exam * coef2) + (participation * coef3);
                    let m = p_obt / somme_c;
                    let tot_point = 20 * somme_c;
                    let pourcentage = (m / 20) * 100;

                    console.log("Somme des coefficients :", somme_c);
                    console.log("Moyenne ponderee :", m);
                    console.log("Pourcentage obtenu :", pourcentage);
                    console.log("Points obtenus :", p_obt, "/", tot_point);

                    rl.close();
                });
            });
        });
    });
});
