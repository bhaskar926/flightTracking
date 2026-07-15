export const normalizeHeading = (oldHeading, newHeading) => {

    let diff = newHeading - oldHeading;

    if (diff > 180)

        diff -= 360;

    if (diff < -180)

        diff += 360;

    return oldHeading + diff;

};