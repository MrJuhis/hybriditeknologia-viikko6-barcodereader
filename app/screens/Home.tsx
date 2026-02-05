import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import {createContext, useContext, useEffect, useState} from 'react';
import { Button, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import AppBar from '../components/AppBar';

export const FacingContext = createContext({
    facing: "back",
    toggleCameraFacing: () => {},
});

export const useFacingContext = () => useContext(FacingContext);

export default function Home() {
    const [permission, requestPermission] = useCameraPermissions();
    const { facing } = useFacingContext();
    const [qr, setQR] = useState("");

    useEffect(() => {
        if (!permission)
            requestPermission();
    }, [permission]);

    return (
        <View style={styles.container}>
            <CameraView style={styles.camera}
                        facing={facing as any}
                        onBarcodeScanned={
                            ({ data }) => {
                                setQR(data);
                            }
                        }
            />
            <View style={styles.buttonContainer}>
                    <Text style={styles.text}>{qr}</Text>
            </View>
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
    },
    message: {
        textAlign: 'center',
        paddingBottom: 10,
    },
    camera: {
        flex: 1,
    },
    buttonContainer: {
        position: 'absolute',
        justifyContent: 'center',
        bottom: 64,
        flexDirection: 'row',
        backgroundColor: 'transparent',
        width: '100%',
        paddingHorizontal: 64,
    },
    button: {
        flex: 1,
        alignItems: 'center',
    },
    text: {
        fontSize: 24,
        fontWeight: 'bold',
        backgroundColor: 'black',
        color: "white",
    },
});
