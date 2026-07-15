import React, {
    useEffect,
    useState,
    useRef,
    useCallback,
    useMemo,
} from "react";

import ClusteredMapView from "react-native-map-clustering";

import FlightMarker from "../components/FlightMarker";
import darkMapStyle from "../constants/darkMapStyle";

import { getFlights } from "../api/openSkyApi";
import useFlightAnimation from "../hooks/useFlightAnimation";
import useVisibleFlights from "../hooks/useVisibleFlights";
import { getBoundingBox } from "../utils/regionUtils";
import { Marker } from "react-native-maps";
import FlightCluster from "../components/FlightCluster";
import { debounce } from "lodash";
import FlightBottomSheet from "../components/FlightBottomSheet";
import useSelectedFlight from "../hooks/useSelectedFlight";

export default function FlightTrackerScreen() {
    const mapRef = useRef(null);
    const loading = useRef(false);
    const bottomSheetRef = useRef(null);


    const {
        selectedFlight,
        selectFlight,
    } = useSelectedFlight();

    const [region, setRegion] = useState({
        latitude: 28.6139,
        longitude: 77.2090,
        latitudeDelta: 8,
        longitudeDelta: 8,
    });

    const regionRef = useRef(region);

    const { visibleFlights, updateFlights, clearFlights } =
        useFlightAnimation();

    const { shouldReload } = useVisibleFlights();

    useEffect(() => {
        regionRef.current = region;
    }, [region]);

    const loadFlights = useCallback(
        async (currentRegion) => {
            if (currentRegion.latitudeDelta > 60) {
                return;
            }
            if (loading.current) return;

            loading.current = true;

            try {
                const movedFar =
                    Math.abs(regionRef.current.latitude - currentRegion.latitude) > 5 ||
                    Math.abs(regionRef.current.longitude - currentRegion.longitude) > 5;

                if (movedFar) {
                    clearFlights();
                }
                const box = getBoundingBox(currentRegion);

                const response = await getFlights(box);
                console.log("Flights received:", response.length);
                if (!Array.isArray(response)) {
                    return;
                }
                const limit =
                    currentRegion.latitudeDelta < 5
                        ? 2000
                        : currentRegion.latitudeDelta < 15
                            ? 1000
                            : 500;

                const flights = response
                    .filter(
                        (item) =>
                            item[5] != null &&
                            item[6] != null &&
                            item[9] != null
                    )
                    .slice(0, limit)
                    .map((item) => ({
                        id: item[0],
                        callsign: item[1]?.trim(),
                        country: item[2],
                        longitude: item[5],
                        latitude: item[6],
                        altitude: item[7],
                        speed: item[9],
                        heading: item[10] ?? 0,
                    }));

                updateFlights(flights);
            } catch (e) {
                console.log(e);
            } finally {
                regionRef.current = currentRegion;
                loading.current = false;
            }
        },
        [updateFlights, clearFlights]
    );

    const debouncedLoadFlights = useMemo(
        () =>
            debounce((region) => {
                loadFlights(region);
            }, 500),
        [loadFlights]
    );

    const onRegionChanged = useCallback(
        (newRegion) => {
            setRegion(newRegion);

            if (shouldReload(newRegion)) {
                debouncedLoadFlights(newRegion);
            }
        },
        [shouldReload, debouncedLoadFlights]
    );

    const handleFlightPress = useCallback((aircraft) => {

        selectFlight(aircraft);

        bottomSheetRef.current?.snapToIndex(0);

    }, [selectFlight]);

    useEffect(() => {
        loadFlights(regionRef.current);

        const timer = setInterval(() => {
            debouncedLoadFlights(regionRef.current);
        }, 5000);

        return () => {
            clearInterval(timer);
            debouncedLoadFlights.cancel();
        };
    }, [loadFlights, debouncedLoadFlights]);


    useEffect(() => {

        if (!selectedFlight) return;

        const id = setInterval(() => {

            const coordinate = selectedFlight.coordinate.__getValue();

            mapRef.current?.animateCamera({
                center: coordinate,
                zoom: 9,
                heading: selectedFlight.heading,
                pitch: 45,
            }, {
                duration: 1000
            });
        }, 1000);
        return () => clearInterval(id);

    }, [selectedFlight]);


    return (
        <>
            <ClusteredMapView
                ref={mapRef}
                style={{ flex: 1 }}
                customMapStyle={darkMapStyle}
                initialRegion={region}
                onRegionChangeComplete={onRegionChanged}
                animationEnabled
                preserveClusterPressBehavior
                minZoom={3}
                maxZoom={18}
                loadingEnabled
                loadingIndicatorColor="#2196F3"
                loadingBackgroundColor="#000"
                radius={45}
                extent={512}
                minPoints={3}
                renderCluster={(cluster) => {

                    return (

                        <Marker
                            key={`cluster-${cluster.clusterId}`}
                            coordinate={cluster.coordinate}
                            tracksViewChanges={false}
                        >
                            <FlightCluster
                                count={cluster.pointCount}
                            />
                        </Marker>
                    )

                }}
            >
                {visibleFlights.map((flight) => (
                    <FlightMarker
                        key={flight.id}
                        aircraft={flight}
                        onPress={handleFlightPress}
                    />
                ))}
            </ClusteredMapView>

            <FlightBottomSheet
                ref={bottomSheetRef}
                flight={selectedFlight}
            />
        </>
    );
}

