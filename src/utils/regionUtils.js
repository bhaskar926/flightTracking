export const getBoundingBox = (region) => {

    return {

        lamin:
            region.latitude -
            region.latitudeDelta / 2,

        lamax:
            region.latitude +
            region.latitudeDelta / 2,

        lomin:
            region.longitude -
            region.longitudeDelta / 2,

        lomax:
            region.longitude +
            region.longitudeDelta / 2,

    };

};
