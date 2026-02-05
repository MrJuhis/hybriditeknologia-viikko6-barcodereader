import React, {useState} from 'react';
import {Appbar} from 'react-native-paper';
import { StackHeaderProps } from '@react-navigation/stack';
import {StyleSheet} from "react-native";
import {useFacingContext} from "../screens/Home";

export default function AppBar({ navigation, back, route }: StackHeaderProps) {

    const { toggleCameraFacing } = useFacingContext();

    return (
        <Appbar.Header style={{backgroundColor: "black"}}>
            <Appbar.Content titleStyle={{color: "white"}} title={route.name} />
                <Appbar.Action
                    icon="camera"
                    style={{backgroundColor: "white"}}
                    onPress={toggleCameraFacing}
                />
        </Appbar.Header>
    );
}

const style = StyleSheet.create({
    bar: {
        backgroundColor: "black",
        color: "white",
    },
});
