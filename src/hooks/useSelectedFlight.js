import { useState, useCallback } from "react";

export default function useSelectedFlight() {

    const [selectedFlight, setSelectedFlight] = useState(null);

    const selectFlight = useCallback((flight) => {
        setSelectedFlight(flight);
    }, []);

    const clearSelection = useCallback(() => {
        setSelectedFlight(null);
    }, []);

    return {
        selectedFlight,
        selectFlight,
        clearSelection,
    };
}