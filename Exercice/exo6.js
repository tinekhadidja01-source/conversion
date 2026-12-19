const rl=require('../helper/base')

rl.question("Entrer la ville de depart : ", (rps) => {

    rl.question("Entrer la ville d'arrivee : ", (rps) => {

        rl.question("Entrer la distance parcourue : ", (rps) => {

            rl.question("Entrer la duree en heures : ", (rps) => {

                rl.question("Entrer la duree en minutes : ", (rps) => {

                    let ville_d = rps;
                    let ville_a = rps;
                    let d = Number(rps);
                    let heures = Number(rps);
                    
                    let min = Number(rps);


                    let duree_tot = heures + min / 60;
                    let duree_min = heures * 60 + min;
                    let vit = d / duree_tot;
                    let t = 100 / vit;

                    console.log("Duree tot en heures decimal :", duree_tot);
                    console.log("Vitesse moyenne :", vit, "km/h");
                    console.log("Duree totale en minutes :", duree_min);
                    console.log("Temps pour parcourir 100 km :", t, "heures");

                    rl.close();
                });
            });
        });
    });
});
