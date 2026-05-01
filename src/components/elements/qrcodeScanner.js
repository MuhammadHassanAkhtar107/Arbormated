import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Alert,
  TouchableOpacity,
  PermissionsAndroid,
  Platform,
} from 'react-native';
import {Camera, CameraType} from 'react-native-camera-kit';

const QRScreen = () => {
  const [scannedData, setScannedData] = useState(null);
  const [isScanning, setIsScanning] = useState(true);

  // Request camera permission
  useEffect(() => {
    const requestCameraPermission = async () => {
      if (Platform.OS === 'android') {
        try {
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.CAMERA,
            {
              title: 'Camera Permission',
              message: 'This app needs camera access to scan QR codes.',
              buttonPositive: 'OK',
            },
          );
          if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
            Alert.alert(
              'Permission Denied',
              'Camera access is required to scan QR codes.',
            );
          }
        } catch (error) {
          console.error('Permission error:', error);
        }
      }
    };
    requestCameraPermission();
  }, []);

  // Handle QR code scan
  const onReadCode = event => {
    if (isScanning) {
      const qrData = event.nativeEvent.codeStringValue;
      setScannedData(qrData);
      setIsScanning(false);
      Alert.alert('QR Code Scanned', `Data: ${qrData}`, [
        {text: 'OK', onPress: () => console.log('OK Pressed')},
      ]);
    }
  };

  // Reset scanner
  const resetScanner = () => {
    setScannedData(null);
    setIsScanning(true);
  };

  return (
    <View style={styles.container}>
      {isScanning && (
        <Camera
          style={styles.camera}
          cameraType={CameraType.Back}
          scanBarcode={true}
          onReadCode={onReadCode}
          showFrame={true}
          laserColor="red"
          frameColor="white"
        />
      )}
      <View style={styles.overlay}>
        <Text style={styles.centerText}>Scan a QR code</Text>
        {scannedData && (
          <View style={styles.bottomContent}>
            <Text style={styles.scannedText}>Scanned: {scannedData}</Text>
            <TouchableOpacity style={styles.button} onPress={resetScanner}>
              <Text style={styles.buttonText}>Scan Again</Text>
            </TouchableOpacity>
          </View>
        )}
        {!scannedData && isScanning && (
          <Text style={styles.instructionText}>
            Position the QR code within the frame
          </Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
  },
  centerText: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 10,
    borderRadius: 5,
  },
  instructionText: {
    fontSize: 16,
    color: '#fff',
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 10,
    borderRadius: 5,
  },
  scannedText: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 10,
    borderRadius: 5,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
  bottomContent: {
    alignItems: 'center',
  },
});

export default QRScreen;
