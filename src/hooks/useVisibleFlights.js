import {useCallback,useRef} from "react";

export default function useVisibleFlights(){

    const currentRegion=useRef(null);

    const shouldReload=
    useCallback((newRegion)=>{

        if(!currentRegion.current){

            currentRegion.current=newRegion;

            return true;

        }

        const latDiff=Math.abs(
            currentRegion.current.latitude-
            newRegion.latitude
        );

        const lngDiff=Math.abs(
            currentRegion.current.longitude-
            newRegion.longitude
        );

        if(

            latDiff>0.30 ||

            lngDiff>0.30

        ){

            currentRegion.current=newRegion;

            return true;

        }

        return false;

    },[]);

    return{

        shouldReload

    };

}