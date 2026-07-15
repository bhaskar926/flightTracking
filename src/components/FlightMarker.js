import React from "react";
import { Marker } from "react-native-maps";
import { Image } from "react-native";



const PlaneImage = require("../assets/plane.png");

function FlightMarker({ aircraft, onPress  }) {

    return (

        <Marker.Animated
            coordinate={aircraft.coordinate}
            anchor={{ x: 0.5, y: 0.5 }}
            tracksViewChanges={false}
            onPress={() => onPress(aircraft)}
        >

            <Image
                source={PlaneImage}
                fadeDuration={0}
                style={{
                    width: 30,
                    height: 30,
                    transform: [
                        {
                            rotate: `${aircraft.heading}deg`,
                        },
                    ],
                }}
            />
        </Marker.Animated>

    );

}

export default React.memo(FlightMarker);