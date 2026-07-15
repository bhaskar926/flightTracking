import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function FlightCluster({
    count
}){

    return(

        <View style={styles.cluster}>

            <Text style={styles.text}>
                {count}
            </Text>

        </View>

    );

}

const styles=StyleSheet.create({

cluster:{

    width:44,

    height:44,

    borderRadius:22,

    backgroundColor:"#1DA1F2",

    justifyContent:"center",

    alignItems:"center",

    borderWidth:2,

    borderColor:"#fff",

},

text:{

    color:"#fff",

    fontWeight:"bold"

}

});