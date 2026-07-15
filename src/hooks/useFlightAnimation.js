import { useRef, useState, useCallback } from "react";
import { AnimatedRegion } from "react-native-maps";

export default function useFlightAnimation() {
    // Flight cache
    const markersRef = useRef(new Map());

    // React rendering
    const [visibleFlights, setVisibleFlights] = useState([]);

    const updateFlights = useCallback((newFlights) => {
        const activeIds = new Set();
        let changed = false;
        newFlights.forEach((flight) => {
            activeIds.add(flight.id);

            const existing = markersRef.current.get(flight.id);

            if (!existing) {
                changed = true;
                // New aircraft
                markersRef.current.set(flight.id, {
                    id: flight.id,
                    coordinate: new AnimatedRegion({
                        latitude: flight.latitude,
                        longitude: flight.longitude,
                    }),
                    heading: flight.heading ?? 0,
                    info: flight,
                });
            } else {
                // Animate only if position changed
                changed = true;
                if (
                    existing.info.latitude !== flight.latitude ||
                    existing.info.longitude !== flight.longitude
                ) {
                    existing.coordinate
                        .timing({
                            latitude: flight.latitude,
                            longitude: flight.longitude,
                            duration: 4500,
                            useNativeDriver: false,
                        })
                        .start(() => {
                            existing.info = flight;
                            existing.heading = flight.heading ?? 0;
                        });
                }

            }
        });

        changed = true;
        // Remove disappeared aircraft
        for (const id of markersRef.current.keys()) {
            if (!activeIds.has(id)) {
                markersRef.current.delete(id);
            }
        }

        // Trigger UI update
        if (changed) {
            setVisibleFlights([...markersRef.current.values()]);
        }
    }, []);


    const clearFlights = useCallback(() => {
        markersRef.current.clear();
        setVisibleFlights([]);
    }, []);

    return {
        visibleFlights,
        updateFlights,
        clearFlights
    };
}