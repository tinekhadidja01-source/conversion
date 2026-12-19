const rl=require('../helper/base')

const H = 3600;
const M = 60;
const J = 86400;

rl.question("Entrer les heures de la duree 1 : ", (rps) => {
    let h1 = Number(rps);

    rl.question("Entrer les minutes de la duree 1 : ", (rps) => {
        let m1 = Number(rps);

        rl.question("Entrer les secondes de la duree 1 : ", (rps) => {
            let s1 = Number(rps);

            rl.question("Entrer les heures de la duree 2 : ", (rps) => {
                let h2 = Number(rps);

                rl.question("Entrer les minutes de la duree 2 : ", (rps) => {
                    let m2 = Number(rps);

                    rl.question("Entrer les secondes de la duree 2 : ", (rps) => {
                        let s2 = Number(rps);

                        rl.question("Entrer les heures de la duree 3 : ", (rps) => {
                            let h3 = Number(rps);

                            rl.question("Entrer les minutes de la duree 3 : ", (rps) => {
                                let m3 = Number(rps);

                                rl.question("Entrer les secondes de la duree 3 : ", (rps) => {
                                    let s3 = Number(rps);

                                    let d_1 = h1 * H + m1 * M + s1;
                                    let d_2 = h2 * H + m2 * M + s2;
                                    let d_3 = h3 * H + m3 * M + s3;

                                    let tot = d_1 + d_2 + d_3;
                                    let moy = tot / 3;

                                    let jours = Math.floor(tot / J);
                                    let r = tot % J;

                                    let heures = Math.floor(r / H);
                                    r = r % H;

                                    let min = Math.floor(r / M);
                                    let sec = r % M;

                                    console.log("Duree 1 en secondes :", d_1);
                                    console.log("Duree 2 en secondes :", d_2);
                                    console.log("Duree 3 en secondes :", d_3);
                                    console.log("Duree totale en secondes :", tot);
                                    console.log("Duree moyenne en secondes :", moy);
                                    console.log("Duree totale :", jours, "jours,", heures, "heures,", min, "minutes,", sec, "secondes");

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
