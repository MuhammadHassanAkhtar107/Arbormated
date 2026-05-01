import React, {useState, useEffect, useRef} from 'react';
import MapView, {PROVIDER_GOOGLE, AnimatedRegion} from 'react-native-maps';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  View,
  StyleSheet,
  Image,
  Text,
  TouchableOpacity,
  Animated,
  Easing,
} from 'react-native';
import ButtonComponent from '../components/elements/buttonComponent';
import Modal from 'react-native-modal';
import {useSelector} from 'react-redux';
import {
  BlockComponent,
  FarmComponent,
  FilterComponent,
  SensorComponent,
  TurbineComponent,
} from '../components/map';
import PinLocationComponent from '../components/elements/pinLocationComponent';
import PinLocationoneComponent from '../components/elements/pinLocationone';
import PinLocationtwoComponent from '../components/elements/pinLocatintwo';
import {windowHeight, windowWidth} from '../constants/loginStyle';
import {useRoute} from '@react-navigation/native';
const ViewMapScreen = ({
  isPickerModalVisible,
  setPickerModalVisible,
  setPinLocationVewNew,
  PinLocation,
}) => {
  const selectedFarm = useSelector(state => state.selectedFarm.farm);
  const mapViewRef = useRef(null);
  const [pinLocationVew, setPinLocationVew] = useState(true);
  const [initialRegion, setInitialRegion] = useState(null);
  const [pinLocation, setPinLocation] = useState(null);
  const [pinLocationVewAA, setPinLocationVewAA] = useState(false);
  const [storedLocationNew, setStoredLocationNew] = useState({
    lat: null,
    lng: null,
  });
  const route = useRoute();
  const markerPosition = useRef(new AnimatedRegion()).current;
  const markerPositionone = useRef(new AnimatedRegion()).current;
  const markerPositiontwo = useRef(new AnimatedRegion()).current;
  const pulseAnimationRunning = useRef(null);
  const farmInitialization = () => {
    if (selectedFarm) {
      const boundaryCoordinates = selectedFarm.boundaryLines || [];
      if (boundaryCoordinates.length > 0) {
        const latitudes = boundaryCoordinates.map(coord => coord.lat);
        const longitudes = boundaryCoordinates.map(coord => coord.lng);
        const avgLatitude =
          latitudes.reduce((sum, lat) => sum + lat, 0) / latitudes.length;
        const avgLongitude =
          longitudes.reduce((sum, lng) => sum + lng, 0) / longitudes.length;
        const region = {
          latitude: avgLatitude,
          longitude: avgLongitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        };
        setInitialRegion(region);
        mapViewRef.current?.animateToRegion(region, 1000);
      }
    }
  };
  const Hidefieldalert = () => {
    setPinLocationVew(false);
    setPinLocationVewAA(true);
    setPinLocationVewNew(true);
    setPickerModalVisible(false);
  };
  const HidefieldalertAA = () => {
    setPinLocationVew(false);
    setPinLocationVewAA(false);
    setPinLocationVewNew(false);
    setPickerModalVisible(false);
  };
  useEffect(() => {
    farmInitialization();
  }, [selectedFarm]);
  useEffect(() => {
    if (initialRegion && mapViewRef.current) {
      mapViewRef.current.animateToRegion(initialRegion, 1000);
      markerPosition
        .timing({
          latitude: initialRegion.latitude,
          longitude: initialRegion.longitude,
          duration: 0,
        })
        .start();
      handleRegionChangeNew(initialRegion);
      handleRegionChangeNewBB(initialRegion);
      console.log('Initial markerPosition:', {
        latitude: initialRegion.latitude,
        longitude: initialRegion.longitude,
      });
    }
  }, [initialRegion]);
  useEffect(() => {
    if (route.params?.location) {
      try {
        const locations = JSON.parse(route.params.location);
        if (Array.isArray(locations) && locations.length > 0) {
          const location = locations[0];
          if (location.lat !== undefined && location.lng !== undefined) {
            setStoredLocationNew({lat: location.lat, lng: location.lng});
            const newRegion = {
              latitude: location.lat,
              longitude: location.lng,
              latitudeDelta: 0.00008,
              longitudeDelta: 0.00008,
            };
            setInitialRegion(newRegion);
            mapViewRef.current?.animateToRegion(newRegion, 1000);
            markerPosition
              .timing({
                latitude: location.lat,
                longitude: location.lng,
                duration: 0,
              })
              .start();
            handleRegionChangeNew(newRegion);
            handleRegionChangeNewBB(newRegion);
            console.log('route.params region:', newRegion);
          } else {
            console.error('Invalid location data in location object');
          }
        } else {
          console.error('Location data is not a valid array or is empty');
        }
      } catch (error) {
        console.error('Error parsing location JSON:', error);
      }
    }
  }, [route.params?.location]);
  const renderBlocks = selectedFarm?.Blocks.map(block => (
    <BlockComponent
      boundaryLines={block?.boundaryLines}
      key={block.label}
      onPress={event => {
        const {coordinate} = event.nativeEvent;
        console.log(coordinate);
      }}
    />
  ));
  const renderPumpVFDS = selectedFarm?.PumpVFDs.map(pump => (
    <TurbineComponent boundaryLines={pump?.boundaryLines} key={pump.label} />
  ));
  const renderFilters = selectedFarm?.Filters.map(filter => (
    <FilterComponent boundaryLines={filter?.boundaryLines} key={filter.label} />
  ));
  const renderSensors = selectedFarm?.Sensors.map(filter => (
    <SensorComponent boundaryLines={filter?.boundaryLines} key={filter.label} />
  ));
  const handleRegionChangeNew = (
    region,
    pixelOffsetLat = 45,
    pixelOffsetLon = 45,
  ) => {
    const latAdjustment =
      (region.latitudeDelta / windowHeight) * pixelOffsetLat;
    const lonAdjustment =
      (region.longitudeDelta / windowWidth) * pixelOffsetLon;

    markerPositionone
      .timing({
        latitude: region.latitude + latAdjustment,
        longitude: region.longitude + lonAdjustment,
        duration: 0,
      })
      .start();
  };

  const handleRegionChangeNewBB = (
    region,
    pixelOffsetLat = 49,
    pixelOffsetLon = 45,
  ) => {
    const latAdjustment =
      (region.latitudeDelta / windowHeight) * pixelOffsetLat;
    const lonAdjustment =
      (region.longitudeDelta / windowWidth) * pixelOffsetLon;
    markerPositiontwo
      .timing({
        latitude: region.latitude + latAdjustment,
        longitude: region.longitude - lonAdjustment,
        duration: 0,
      })
      .start();
  };
  const handleRegionChange = region => {
    handleRegionChangeNew(region);
    handleRegionChangeNewBB(region);
    markerPosition
      .timing({
        latitude: region.latitude,
        longitude: region.longitude,
        duration: 0,
      })
      .start();
  };
  useEffect(() => {}, [markerPosition, markerPositionone, markerPositiontwo]);
  useEffect(() => {}, [pinLocationVew, pinLocation, pinLocationVewAA]);
  const pulseAnimation = useRef(new Animated.Value(1)).current;
  const handleRegionChangeComplete = region => {
    const {latitude, longitude} = region;
    console.log(
      `Map center coordinates: Latitude: ${latitude}, Longitude: ${longitude}`,
    );
    setPinLocation({latitude, longitude});
    PinLocation({latitude, longitude});
    if (region && region.longitudeDelta) {
      const currentZoomLevel = Math.log2(360 / region.longitudeDelta);
      console.log(currentZoomLevel);
    }
  };
  if (route.params && route.params.location) {
    try {
      const locations = JSON.parse(route.params.location);
      if (Array.isArray(locations) && locations.length > 0) {
        const location = locations[0];
        if (location.lat !== undefined && location.lng !== undefined) {
          setStoredLocationNew({lat: location.lat, lng: location.lng});
          const newRegion = {
            latitude: location.lat,
            longitude: location.lng,
            latitudeDelta: 0.00008,
            longitudeDelta: 0.00008,
          };
          if (
            mapViewRef.current &&
            location.lat !== undefined &&
            location.lng !== undefined
          ) {
            mapViewRef.current.animateToRegion(newRegion, 1000);
          }
        } else {
          console.error('Invalid location data in location object');
        }
      } else {
        console.error('Location data is not a valid array or is empty');
      }
    } catch (error) {
      console.error('Error parsing location JSON:', error);
    }
  } else {
    // console.log('route.params or route.params.location is undefined');
  }
  const startPulseAnimation = () => {
    pulseAnimationRunning.current = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnimation, {
          toValue: 1.2,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnimation, {
          toValue: 1,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    );
    pulseAnimationRunning.current.start();
  };
  useEffect(() => {
    startPulseAnimation();
  }, [storedLocationNew]);
  return (
    <>
      <Modal
        isVisible={isPickerModalVisible}
        backdropColor="#000"
        backdropOpacity={1}
        onRequestClose={() => setPickerModalVisible(false)}>
        <View
          style={{
            width: windowWidth,
            height: hp('75%'),
            backgroundColor: '#1c1c1e',
            borderRadius: 12,
            position: 'absolute',
            alignSelf: 'center',
            bottom: -hp('3%'),
          }}>
          <View style={styles.uperLine}></View>
          <Text
            style={{
              color: '#fff',
              fontSize: 16,
              fontWeight: '700',
              textAlign: 'center',
              alignSelf: 'center',
              top: 16,
            }}>
            Select Alert Location
          </Text>
          <TouchableOpacity onPress={() => setPickerModalVisible(false)}>
            <Image
              style={[styles.Imagestylequestion]}
              source={require('../../assets/cross-black.png')}
            />
          </TouchableOpacity>
          {/* {initialRegion ? ( */}
          <MapView
            ref={mapViewRef}
            provider={PROVIDER_GOOGLE}
            style={styles.map}
            mapType="satellite"
            initialRegion={initialRegion}
            onRegionChangeComplete={handleRegionChangeComplete}
            onRegionChange={handleRegionChange}
            showsUserLocation={true}
            showsMyLocationButton={true}
            moveOnMarkerPress={true}
            toolbarEnabled={false}
            zoomControlEnabled={false}
            rotateEnabled={false}>
            {/* <FarmComponent boundaryLines={selectedFarm.boundaryLines} /> */}
            {/* {selectedFarm.Blocks && renderBlocks} */}
            {selectedFarm && (
              <FarmComponent boundaryLines={selectedFarm.boundaryLines} />
            )}
            {renderBlocks}
            {renderPumpVFDS}
            {renderFilters}
            {renderSensors}
            {/* {pinLocationVew && ( */}
            <PinLocationComponent
              coordinate={markerPosition}
              onPress={Hidefieldalert}></PinLocationComponent>
            {/*  )} */}
            {/*  {pinLocationVew && ( */}
            <PinLocationoneComponent
              coordinate={markerPositionone}
              onPress={HidefieldalertAA}></PinLocationoneComponent>
            {/*  )} */}
            {/* {pinLocationVew && ( */}
            <PinLocationtwoComponent
              coordinate={markerPositiontwo}
              onPress={Hidefieldalert}></PinLocationtwoComponent>
            {/* )} */}
          </MapView>
          {/* ) : null} */}
          <ButtonComponent
            backgroundColor={'#2DB56A'}
            borderRadius={6}
            borderColor={'#2DB56A'}
            borderWidth={0.6}
            height={hp('5%')}
            width={wp('95%')}
            Buttontitle={'Select This Point'}
            color={'#000000'}
            fontSize={hp('2.2%')}
            fontWeight={'600'}
            textAlign={'center'}
            justifyContent={'center'}
            marginTop={hp('7%')}
            alignSelf={'center'}
            onPress={Hidefieldalert}
          />
        </View>
      </Modal>
    </>
  );
};
const styles = StyleSheet.create({
  map: {
    height: hp('50%'),
    top: hp('5%'),
    width: windowWidth / 1.06,
    alignSelf: 'center',
    borderRadius: 22,
  },
  Imagestylequestion: {
    height: hp('3%'),
    width: hp('3%'),
    right: 14,
    top: -7,
    position: 'absolute',
  },
  uperLine: {
    height: 4,
    width: 35,
    backgroundColor: '#EBEBF54D',
    borderRadius: 10,
    alignSelf: 'center',
    position: 'absolute',
    top: 7,
  },
});

export default ViewMapScreen;
