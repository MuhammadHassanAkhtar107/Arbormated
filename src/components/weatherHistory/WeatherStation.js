import React, {useState, useRef, useEffect} from 'react';
import {View, Text, Image, StyleSheet, TouchableOpacity} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import {ScrollView} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MqttSubscriber from '../mqtt/mqttData';

import {formatTimeDifference} from '../../util/timeFunction';
import WeatherstationMap from '../../screens/weatherStationMap';

const WeatherStation = ({navigation, handleNewone}) => {
  const radius = 38;
  const maxProgress = 100;
  const circumference = 2 * Math.PI * radius;
  const [temperature, setTemperature] = useState(80);
  const centerX = 50;
  const centerY = 50;

  const calculateDotPosition = humidity => {
    const angle = (humidity / maxProgress) * 2 * Math.PI - Math.PI / 1;
    const x = centerX - radius * Math.cos(angle);
    const y = centerY - radius * Math.sin(angle);
    const progressOffset =
      ((maxProgress - humidity) / maxProgress) * circumference;
    return {x, y, progressOffset};
  };

  const [weatherStations, setWeatherStations] = useState(null);
  const [weatherStationsName, setWeatherStationsName] = useState([]);
  const [weatherMessages, setWeatherMessages] = useState([]);
  const [errorMessage, setErrorMessage] = useState(null);
  const scrollViewRef = useRef(null);

  useEffect(() => {
    const getWeatherData = async () => {
      try {
        const storedWeatherData = await AsyncStorage.getItem('weatherStation');
        if (storedWeatherData) {
          const parsedWeatherData = JSON.parse(storedWeatherData);
          if (Array.isArray(parsedWeatherData)) {
            setWeatherStationsName(parsedWeatherData);
          } else {
            throw new Error('Weather station data is not an array');
          }
        } else {
        }
      } catch (error) {
        setErrorMessage('Failed to load weather data');
      }
    };

    getWeatherData();
  }, []);

  // Render views based on weatherStationsName and weatherMessages
  const renderViews = weatherStationsName.map((station, index) => {
    const mqttData = weatherMessages.find(msg => msg.id === station.Id) || {};
    return {
      id: station.Id,
      name: station.name || 'Unknown',
      wind: `${mqttData.windSpeed || '00'}km/h`,
      temperature: `${mqttData.temprature || '00'}°C`,
      humidity: `${mqttData.humidity || '00'}%`,
      soilMoisture: `${mqttData.soilMoisture || '00'}%`,
      pressure: `${mqttData.pressure || '00'}hPa`,
      lastTransmission: mqttData.lastTransmission,
      status: mqttData.status,
      serialNumber: station.serialNumber, // Added serialNumber
    };
  });

  // Extract boundaryLines, statuses, names, and IDs for WeatherstationMap
  const boundaryLinesData = weatherStationsName.map(
    station => station.boundaryLines.boundaryLines,
  );

  const stationNames = renderViews.map(station => station.name);

  const stationStatuses = renderViews.map(station => station.status);
  const stationIds = renderViews.map(station => station.serialNumber); // Corrected from serialNumbe to serialNumber

  const handleWeatherStations = id => {
    setWeatherStations(id);
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({y: 0, animated: true});
    }
  };

  const handlePress = station => {
    const areaName = weatherMessages.map(station => station.location);
    const battery = weatherMessages.map(station => station.battery);
    const signal = weatherMessages.map(station => station.signalStrength);
    const currentStationId = station.serialNumber;
    const currentBoundaryLines =
      boundaryLinesData[renderViews.findIndex(s => s.id === station.id)];
    handleNewone({
      station,
      currentStationId,
      currentBoundaryLines,
      areaName,
      battery,
      signal,
    });
  };

  return (
    <View style={styles.container}>
      {weatherStationsName.map(station => (
        <MqttSubscriber
          key={station.Id}
          topic={`gateway/farm/weatherStation/${station.serialNumber}`}
          onMessage={message => {
            try {
              const data = JSON.parse(message);

              setWeatherMessages(prev => {
                const updatedMessages = prev.filter(
                  msg => msg.id !== station.Id,
                );
                return [...updatedMessages, {...data, id: station.Id}];
              });
            } catch (error) {}
          }}
        />
      ))}
      <View style={styles.ImageBackgroundStyle}>
        <WeatherstationMap
          boundaryLines={boundaryLinesData}
          stationStatuses={stationStatuses}
          stationName={stationNames}
          stationIds={stationIds}
          onStationPress={handlePress} // Pass the handlePress function
        />
      </View>
      {errorMessage ? (
        <Text style={styles.errorText}>{errorMessage}</Text>
      ) : renderViews.length > 0 ? (
        renderViews.map((station, index) => (
          <TouchableOpacity
            key={station.id}
            onPress={() => handleWeatherStations(station.id)}
            style={[
              styles.locationiconView,
              {
                marginTop: hp(`${4 + index * 4}%`),
                left: index % 2 === 0 ? 40 : wp('70%'),
              },
            ]}>
            {/* Commented out icons and names */}
          </TouchableOpacity>
        ))
      ) : (
        <Text style={styles.noDataText}>No weather data available</Text>
      )}

      <ScrollView
        showsVerticalScrollIndicator={false}
        ref={scrollViewRef}
        style={{marginTop: -hp('21%')}}>
        <View style={{alignItems: 'center'}}>
          <View>
            {errorMessage ? (
              <Text style={styles.errorText}>{errorMessage}</Text>
            ) : renderViews.length > 0 ? (
              renderViews.map((station, index) => (
                <TouchableOpacity
                  key={station.id}
                  style={[
                    styles.View1,
                    {
                      backgroundColor: '#1C1C1E',
                      opacity: station.status ? 1 : 0.5,
                      elevation: station.status ? 4 : 0,
                    },
                  ]}
                  onPress={() => {
                    if (station.status) {
                      handlePress(station); // Call handlePress with station data
                    }
                  }}>
                  <View style={styles.stationMainView}>
                    <View style={styles.stationSecondView}>
                      <Image
                        source={
                          station.status
                            ? require('../../../assets/GreenSignalIcon.png')
                            : require('../../../assets/RedSignalIcon.png')
                        }
                        style={{width: wp('5%'), height: hp('2%')}}
                      />
                      <Text style={styles.TxtWeather}>{station.name}</Text>
                    </View>
                    <View style={styles.stationSecondView}>
                      <Image
                        source={require('../../../assets/RefreshImage.png')}
                        style={{
                          width: wp('4%'),
                          height: hp('2%'),
                          resizeMode: 'contain',
                        }}
                      />
                      <Text
                        style={{
                          color: '#EBEBF599',
                          marginLeft: wp('2%'),
                          fontSize: 12,
                        }}>
                        {station.lastTransmission
                          ? formatTimeDifference(station.lastTransmission)
                          : 'N/A'}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.TempStationViewStyles}>
                    <Text style={styles.leftTextStyle}>Temperature</Text>
                    <View style={styles.RightFieldStyle}>
                      <View style={styles.rigthFiledLeftView}>
                        <Image
                          source={require('../../../assets/TemperatureLevel.png')}
                          style={styles.FieldIconStyle}
                        />
                        <Text style={styles.FieldText1}>
                          {station.temperature.split('°C')[0]}
                        </Text>
                      </View>
                      <Text style={styles.FieldText}>°C</Text>
                    </View>
                  </View>
                  <View style={styles.TempStationViewStyles}>
                    <Text style={styles.leftTextStyle}>Humidity</Text>
                    <View style={styles.RightFieldStyle}>
                      <View style={styles.rigthFiledLeftView}>
                        <Image
                          source={require('../../../assets/HumidityIcon.png')}
                          style={styles.FieldIconStyle}
                        />
                        <Text style={styles.FieldText1}>
                          {station.humidity.split('%')[0]}
                        </Text>
                      </View>
                      <Text style={styles.FieldText}>%</Text>
                    </View>
                  </View>
                  <View style={styles.TempStationViewStyles}>
                    <Text style={styles.leftTextStyle}>Soil moisture</Text>
                    <Text
                      style={{
                        marginLeft: -wp('20%'),
                        color: '#FF453A',
                        fontSize: 12,
                      }}>
                      (High)
                    </Text>
                    <View style={styles.RightRedFieldStyle}>
                      <View style={styles.rigthFiledLeftView}>
                        <Image
                          source={require('../../../assets/SoilMoistureIcon.png')}
                          style={styles.FieldIconStyle}
                        />
                        <Text style={styles.FieldText1}>
                          {station.soilMoisture.split('%')[0]}
                        </Text>
                      </View>
                      <Text style={styles.FieldText}>%</Text>
                    </View>
                  </View>
                  <View style={styles.TempStationViewStyles}>
                    <Text style={styles.leftTextStyle}>Wind Speed</Text>
                    <View style={styles.RightFieldStyle}>
                      <View style={styles.rigthFiledLeftView}>
                        <Image
                          source={require('../../../assets/WindSpeedIcon.png')}
                          style={styles.FieldIconStyle}
                        />
                        <Text style={styles.FieldText1}>
                          {station.wind.split('km/h')[0]}
                        </Text>
                      </View>
                      <Text style={styles.FieldText}>km/h</Text>
                    </View>
                  </View>
                  <View style={styles.TempStationViewStyles}>
                    <Text style={styles.leftTextStyle}>Pressure</Text>
                    <Text
                      style={{
                        marginLeft: -wp('27%'),
                        color: '#FFD60A',
                        fontSize: 12,
                      }}>
                      (Low)
                    </Text>
                    <View style={styles.RightYellowFieldStyle}>
                      <View style={styles.rigthFiledLeftView}>
                        <Image
                          source={require('../../../assets/PressureIcon.png')}
                          style={styles.FieldIconStyle}
                        />
                        <Text style={styles.FieldText1}>
                          {station.pressure.split('hPa')[0]}
                        </Text>
                      </View>
                      <Text style={styles.FieldText}>hPa</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))
            ) : (
              <Text style={styles.noDataText}>No weather data available</Text>
            )}
          </View>
          <View style={{width: wp('100%'), height: hp('10%')}}></View>
        </View>
      </ScrollView>
    </View>
  );
};

// Styles remain unchanged
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingTop: hp('2%'),
  },
  ImageBackgroundStyle: {
    width: '100%',
    height: '62%',
    resizeMode: 'contain',
    borderRadius: 22,
  },
  View1: {
    marginTop: hp('1.5%'),
    width: wp('96%'),
    shadowColor: 'black',
    shadowOffset: {width: 10, height: 0},
    shadowOpacity: 3,
    shadowRadius: 5,
    flexDirection: 'column',
    paddingTop: 3,
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 10,
  },
  stationMainView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: wp('89%'),
    paddingHorizontal: 5,
    paddingVertical: 10,
  },
  stationSecondView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  TempStationViewStyles: {
    width: wp('88%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp('0.1%'),
  },
  leftTextStyle: {
    color: '#EBEBF599',
    marginLeft: wp('2%'),
    fontSize: 12,
  },
  RightFieldStyle: {
    width: wp('35%'),
    justifyContent: 'space-between',
    backgroundColor: '#78788052',
    flexDirection: 'row',
    padding: '2%',
    paddingHorizontal: '2%',
    height: '90%',
    alignItems: 'center',
    borderRadius: 5,
  },
  RightRedFieldStyle: {
    width: wp('35%'),
    justifyContent: 'space-between',
    backgroundColor: '#78788052',
    flexDirection: 'row',
    padding: '2%',
    paddingHorizontal: '2%',
    height: '90%',
    alignItems: 'center',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#FF453A',
  },
  RightYellowFieldStyle: {
    width: wp('35%'),
    justifyContent: 'space-between',
    backgroundColor: '#78788052',
    flexDirection: 'row',
    padding: '2%',
    paddingHorizontal: '2%',
    height: '90%',
    alignItems: 'center',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#FFD60A',
  },
  rigthFiledLeftView: {
    flexDirection: 'row',
    width: '30%',
    justifyContent: 'space-between',
  },
  FieldIconStyle: {
    width: wp('4%'),
    height: hp('2%'),
    resizeMode: 'contain',
  },
  FieldText: {
    fontSize: 12,
    color: '#FFFFFF',
    marginLeft: wp('2%'),
  },
  FieldText1: {
    fontSize: 12,
    color: '#FFFFFF',
    marginLeft: wp('2%'),
    width: wp('15%'),
  },
  TxtWeather: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '600',
    marginLeft: wp('2%'),
  },
  locationicon: {
    width: hp('3%'),
    height: hp('3%'),
    resizeMode: 'contain',
  },
  locationiconView: {
    position: 'absolute',
    flexDirection: 'column',
    alignItems: 'center',
  },
  noDataText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    marginTop: hp('20%'),
  },
  errorText: {
    color: '#FF453A',
    fontSize: 16,
    textAlign: 'center',
    marginTop: hp('20%'),
  },
});

export default WeatherStation;
