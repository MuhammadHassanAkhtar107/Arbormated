import React, {useRef, useEffect} from 'react';
import MapView, {PROVIDER_GOOGLE, Marker} from 'react-native-maps';
import {StyleSheet, Image, View, Text} from 'react-native';
import {windowWidth, windowHeight} from '../constants/loginStyle';

const WeatherstationMap = ({boundaryLines, stationStatuses, stationName}) => {
  const mapViewRef = useRef(null);

  // Calculate initial region based on boundaryLines
  const initialRegion =
    boundaryLines && boundaryLines.length > 0 && boundaryLines[0].length > 0
      ? {
          latitude: boundaryLines[0][0].lat,
          longitude: boundaryLines[0][0].lng,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }
      : {
          latitude: 37.78825, // Default fallback
          longitude: -122.4324,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        };

  useEffect(() => {
    if (
      mapViewRef.current &&
      boundaryLines &&
      boundaryLines.length > 0 &&
      boundaryLines[0].length > 0
    ) {
      mapViewRef.current.animateToRegion(initialRegion, 1000);
    }
  }, [boundaryLines]);

  return (
    <MapView
      ref={mapViewRef}
      provider={PROVIDER_GOOGLE}
      style={styles.map}
      mapType="satellite"
      initialRegion={initialRegion}>
      {boundaryLines &&
        boundaryLines.map((stationLines, index) =>
          stationLines.map((point, pointIndex) => (
            <Marker
              key={`${index}-${pointIndex}`}
              coordinate={{
                latitude: point.lat,
                longitude: point.lng,
              }}>
              <View style={styles.markerContainer}>
                <Image
                  source={
                    stationStatuses && stationStatuses[index] === true
                      ? require('../../assets/GreenSignalIcon.png') // Adjust path as needed
                      : require('../../assets/RedSignalIcon.png') // Adjust path as needed
                  }
                  style={styles.markerImage}
                />
                <Text style={styles.stationName}>
                  {stationName && stationName[index]
                    ? stationName[index]
                    : `Station ${index + 1}`}
                </Text>
              </View>
            </Marker>
          )),
        )}
    </MapView>
  );
};

const styles = StyleSheet.create({
  map: {
    width: windowWidth,
    height: windowHeight / 3.5,
  },
  markerContainer: {
    alignItems: 'center',
  },
  markerImage: {
    width: 26,
    height: 26,
    resizeMode: 'contain',
  },
  stationName: {
    color: '#fff', // White text for visibility on satellite map
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 2, // Space between image and text
    textAlign: 'center',
    // backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background for readability
    // paddingHorizontal: 4,
    // paddingVertical: 2,
    // borderRadius: 2,
  },
});

export default WeatherstationMap;
