const rl=require('../helper/base')

const R = 6371;
const PI = 3.14;

rl.question("Entrer la latitude de la premiere ville : ", (rps) => {
    let lat1 = Number(rps);

    rl.question("Entrer la longitude de la premiere ville : ", (rps) => {
        let lon1 = Number(rps);

        rl.question("Entrer la latitude de la deuxieme ville : ", (rps) => {
            let lat2 = Number(rps);

            rl.question("Entrer la longitude de la deuxieme ville : ", (rps) => {
                let lon2 = Number(rps);

                let delta_lat = lat2 - lat1;
                let delta_lon = lon2 - lon1;

                let lat1_rad = lat1 * PI / 180;
                let lat2_rad = lat2 * PI / 180;
                let delta_lat_rad = delta_lat * PI / 180;
                let delta_lon_rad = delta_lon * PI / 180;

                let a = Math.pow(Math.sin(delta_lat_rad / 2), 2) + Math.cos(lat1_rad) * Math.cos(lat2_rad) * Math.pow(Math.sin(delta_lon_rad / 2), 2);
                let d = 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

                console.log("Difference de latitude :", delta_lat);
                console.log("Difference de longitude :", delta_lon);
                console.log("Distance approximative :", d, "km");

                rl.close();
            });
        });
    });
});
