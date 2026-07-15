import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "../screens/HomeScreen";
import FlightTrackerScreen from "../screens/FlightTrackerScreen";
import { GestureHandlerRootView } from "react-native-gesture-handler";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    return (
        <GestureHandlerRootView style={{flex:1}}>
            <NavigationContainer>
                <Stack.Navigator
                    screenOptions={{
                        headerShown: false,
                        animation: "slide_from_right",
                    }}
                >
                    <Stack.Screen
                        name="Home"
                        component={HomeScreen}
                    />

                    <Stack.Screen
                        name="FlightTrackerScreen"
                        component={FlightTrackerScreen}
                    />
                </Stack.Navigator>
            </NavigationContainer>
        </GestureHandlerRootView>
    );
}