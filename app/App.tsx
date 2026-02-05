import 'react-native-gesture-handler';
import React, {useEffect, useState} from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator  } from '@react-navigation/stack';
import Home, {useFacingContext, FacingContext} from './screens/Home';
import Details from './screens/Details';
import AppBar from "./components/AppBar";
import {CameraType} from "expo-camera";

const Stack = createStackNavigator();


export default function App() {
    const [facing, setFacing] = useState<CameraType>('back');
    const toggleCameraFacing = () => setFacing(current => (current === 'back' ? 'front' : 'back'));

    return (
        <FacingContext.Provider value={{ facing, toggleCameraFacing }}>
        <NavigationContainer theme={{colors: {background: "black"}}}>
            <Stack.Navigator initialRouteName="Home"
            screenOptions={{
            header: (props) => <AppBar {...props} />,
            }}
            >
                <Stack.Screen name="Home" component={Home} />
                <Stack.Screen name="Details" component={Details} />
            </Stack.Navigator>
        </NavigationContainer>
        </FacingContext.Provider>
    );
}
