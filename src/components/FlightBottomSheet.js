import React, { forwardRef, useMemo } from "react";
import BottomSheet from "@gorhom/bottom-sheet";
import { View, Text, StyleSheet } from "react-native";

const FlightBottomSheet = forwardRef(({ flight }, ref) => {

    const snapPoints = useMemo(() => ["25%", "45%"], []);

    return (

        <BottomSheet
            ref={ref}
            index={-1}
            snapPoints={snapPoints}
        >

            <View style={styles.container}>

                {flight ? (
                    <>
                        <Text style={styles.title}>
                            {flight.info.callsign || "Unknown"}
                        </Text>

                        <Text>Country : {flight.info.country}</Text>

                        <Text>
                            Altitude : {Math.round(flight.info.altitude)} m
                        </Text>

                        <Text>
                            Speed : {Math.round(flight.info.speed)} km/h
                        </Text>

                        <Text>
                            Heading : {flight.heading}°
                        </Text>
                    </>
                ) : (
                    <Text>No Flight Selected</Text>
                )}

            </View>

        </BottomSheet>

    );

});

const styles = StyleSheet.create({

    container: {
        flex: 1,
        padding: 20,
    },

    title: {
        fontSize: 20,
        fontWeight: "700",
        marginBottom: 12,
    }

});

export default FlightBottomSheet;