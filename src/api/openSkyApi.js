import axios from "axios";

const BASE_URL =
    "https://opensky-network.org/api/states/all";

export const getFlights = async (region) => {

    try {

        const response =
            await axios.get(BASE_URL, {

                params: {

                    lamin: region.lamin,

                    lamax: region.lamax,

                    lomin: region.lomin,

                    lomax: region.lomax,

                }

            });

        console.log("Status:", response.status);
        console.log("States:", response.data.states?.length || 0);
        return response.data.states || [];

    }

    catch (e) {

        return [];

    }

}