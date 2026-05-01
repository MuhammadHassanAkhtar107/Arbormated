import {
  View,
  StyleSheet,
  BackHandler,
  TouchableOpacity,
  Image,
} from 'react-native';
import UserService from '../server/userServices';
import { useDispatch, useSelector } from 'react-redux';
import {
  FarmComponent,
  BlockComponent,
  SelectFarmComponent,
  TurbineComponent,
  FilterComponent,
  SensorComponent,
} from '../components/map';
import React, { useState, useEffect, useRef } from 'react';
import NavigationBar from 'react-native-system-navigation-bar';
import FooterComponent from '../components/elements/footerComponent';
import MapView, { PROVIDER_GOOGLE } from 'react-native-maps';
import HeaderComponent from '../components/elements/headerComponent';
import { FieldAlert } from '../components/fieldAlert';
import { setFarmsData } from '../redux/slice/farmsDataSlice';
import { setSelectedFarm } from '../redux/slice/selectedFarmSlice';
import mqttManager from '../components/mqtt/mqttRedux';
import { setSelectedFarmWeather } from '../redux/slice/selectedFarmWeatherSlice';
import logIcon from '../../assets/logo-update.png';
import bellIcon from '../../assets/bell-icon.png';
import eyeIcon from '../../assets/eye-icon.png';
import showEyeIcon from '../../assets/showEyeIcon.png';
import SnapCarouselComponent from '../components/carouselComponent/snapCarousel';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import MapBottomFieldAlert from '../components/fieldAlert/mapBottomFieldAlert';
import ButtonComponent from '../components/elements/buttonComponent';

const ViewFarms = () => {
  const mapViewRef = useRef(null);
  const dispatch = useDispatch();
  const farmsData = useSelector(state => state.farmsData.farmsData);
  const selectedFarm = useSelector(state => state.selectedFarm.farm);
  const [initialRegion, setInitialRegion] = useState(null);
  const [showFieldAlert, setShowFieldAlert] = useState(false);
  const [toggleItems, setToggleItems] = useState(true);
  const farmId = selectedFarm?.Id;
  const [rotated, setRotated] = useState(false);
  const handlePress = () => {
    setRotated(prev => !prev);
  };
  const setNavigationBar = () => {
    NavigationBar.setNavigationColor('#17181C', true);
  };

  useEffect(() => {
    setNavigationBar();
  }, []);

  const toggleData = () => {
    setToggleItems(!toggleItems);
  };

  useEffect(() => {
    if (!showFieldAlert) return;
    const backAction = () => {
      setShowFieldAlert(false);
      return true;
    };
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );
    return () => backHandler.remove();
  }, [showFieldAlert]);

  const fetchFarmsData = async () => {
    const response = await UserService.getFarmerFarms();
    const farms = response.data;
    if (farms && farms.length > 0) {
      dispatch(setFarmsData(farms));
      dispatch(setSelectedFarm(farms[0]));
    }
  };

  useEffect(() => {
    fetchFarmsData();
  }, []);

  const farmInitialization = async () => {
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
          latitudeDelta: 0.0008,
          longitudeDelta: 0.0008,
        };
        setInitialRegion(region);
        mapViewRef.current?.animateToRegion(region, 1000);
      }
      mqttManager.initializeClient();

      selectedFarm?.Blocks.forEach(block => {
        mqttManager.subscribeTopic(
          `gateway/${block.gatewayId}/block/${block.Id}/data`,
        );
        mqttManager.subscribeTopic(
          `gateway/${block.gatewayId}/block/${block.Id}`,
        );
      });
      selectedFarm?.Sensors.forEach(sensor => {
        mqttManager.subscribeTopic(
          `gateway/${sensor.gatewayId}/sensor/${sensor.Id}/data`,
        );
      });
      selectedFarm?.PumpVFDs.forEach(vfd => {
        mqttManager.subscribeTopic(`vfd/${vfd.Id}/data`);
        mqttManager.subscribeTopic(`vfd/${vfd.Id}`);
      });
      const [currentWeather, weatherHistory, weatherForecast] =
        await Promise.all([
          UserService.getCurrentWeather(farmId),
          UserService.getWeatherHistory(farmId),
          UserService.getWeatherForecast(farmId),
        ]);
      dispatch(
        setSelectedFarmWeather({
          currentWeather,
          weatherHistory,
          weatherForecast,
        }),
      );
    }
  };

  useEffect(() => {
    farmInitialization();
  }, [selectedFarm]);

  const renderBlocks = selectedFarm?.Blocks.map(block => (
    <BlockComponent
      boundaryLines={block?.boundaryLines}
      key={block.label}
      onPress={event => {
        const { coordinate } = event.nativeEvent;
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

  return (
    <View style={{ flex: 1 }}>
      <HeaderComponent
        logoIconImage={logIcon}
        bellIcon={bellIcon}
        eyeIcon={toggleItems ? showEyeIcon : eyeIcon}
        hideItems={toggleData}
        backgroundColor={'#141715'}
      />
      {initialRegion && selectedFarm ? (
        <>
          <MapView
            ref={mapViewRef}
            provider={PROVIDER_GOOGLE}
            style={styles.map}
            mapType="satellite"
            initialRegion={initialRegion}
            showsUserLocation={true}
            showsMyLocationButton={true}
            moveOnMarkerPress={true}
            toolbarEnabled={false}
            zoomControlEnabled={false}
            rotateEnabled={false}>
            <FarmComponent boundaryLines={selectedFarm.boundaryLines} />
            {selectedFarm.Blocks && renderBlocks}
            {renderPumpVFDS}
            {renderFilters}
            {renderSensors}
          </MapView>
          {toggleItems && (
            <View style={styles.carouselOverlay}>
              <SnapCarouselComponent />
            </View>
          )}
          {toggleItems && rotated && (
            <View style={styles.mapBottomFieldAlert}>
              <MapBottomFieldAlert />
            </View>
          )}
          {toggleItems && (
            <TouchableOpacity
              style={[
                styles.fieldBottomHideArrow,
                { bottom: rotated ? hp('24%') : hp('10%') },
              ]}
              onPress={handlePress}>
              <Image
                source={require('../../assets/keyboard_arrow_down.png')}
                style={{
                  width: hp('4%'),
                  height: hp('4%'),
                  resizeMode: 'contain',
                  transform: [{ rotate: rotated ? '0deg' : '180deg' }],
                }}
              />
            </TouchableOpacity>
          )}
        </>
      ) : null}
      {farmsData.length > 1 && <SelectFarmComponent farmsData={farmsData} />}
      <FieldAlert
        selectedFarmid={farmId}
        showFieldAlert={showFieldAlert}
        setShowFieldAlert={setShowFieldAlert}
        showFloatingButton={toggleItems}
        moveOnTop={rotated}
      />
      <View style={styles.footerContainer}>
        <FooterComponent activeTab="map" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  footerContainer: {
    position: 'absolute',
    flex: 1,
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  headerContainer: {
    position: 'absolute',
    alignSelf: 'center',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  carouselOverlay: {
    width: wp('55%'),
    position: 'absolute',
    marginTop: hp('13%'),
    marginLeft: wp('3%'),
  },
  mapBottomFieldAlert: {
    position: 'absolute',
    bottom: hp('9%'),
    width: '100%',
    zIndex: 1,
  },
  fieldBottomHideArrow: {
    width: wp('12%'),
    height: hp('6%'),
    marginTop: hp('76%'),
    marginLeft: wp('5%'),
    backgroundColor: 'rgba(55, 59, 56, 0.55)',
    borderRadius: 8,
    borderColor: '#1212144D',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    position: 'absolute'
  },
  DrowpDownArrow: {
    width: wp('7%'),
    height: hp('6%'),
    resizeMode: 'contain',
  },
});

export default ViewFarms;
