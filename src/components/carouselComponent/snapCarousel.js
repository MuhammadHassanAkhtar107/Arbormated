import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';
import Carousel, { Pagination } from 'react-native-snap-carousel';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useSelector } from 'react-redux';
import { windowHeight } from '../../constants/loginStyle';
const SnapCarouselComponent = () => {
  const carouselHeight = hp(
    windowHeight >= 800 ? '20%' : windowHeight >= 600 ? '20%' : '25%',
  );
  const itemHeight = hp(
    windowHeight >= 800 ? '19%' : windowHeight >= 600 ? '20%' : '24%',
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [carouselData, setCarouselData] = useState([]);
  const [isCity, setIsCity] = useState(null);
  const [isState, setIsState] = useState(null);
  const [temperature, setTemperature] = useState(null);
  const [humidity, setHumidity] = useState(null);
  const [windSpeed, setWindSpeed] = useState(null);
  const [moisture, setMoisture] = useState(null);
  const weather = useSelector(state => state.selectedFarmWeather.weather);
  const weatherData = weather?.currentWeather?.current;
  const text = weatherData?.condition.text;
  useEffect(() => {
    const tempData = [
      {
        id: 1,
        icon: { uri: `https:${weatherData?.condition?.icon}` },
        text: text || 'N/A',
      },
      {
        id: 2,
        icon: require('../../../assets/HumidityBold.png'),
        text: 'Humidity',
        value: weatherData?.humidity + ' %' || 'N/A',
      },
      // {
      // id: 3,
      // icon: require('../../../assets/pressure-Icon.png'),
      // text: 'Pressure',
      // value: weatherData?.pressure_mb + ' hpa' || 'N/A',
      // },
      // {
      // id: 4,
      // icon: require('../../../assets/WindIcon.png'),
      // text: 'Wind',
      // value: weatherData?.wind_kph + ' km/h' || 'N/A',
      // },
    ];
    setCarouselData(tempData);
  }, [weatherData]);
  useEffect(() => {
    const fetchWeatherData = async () => {
      try {
        const currentCity = weather?.currentWeather?.location?.name;
        const currentRegion = weather?.currentWeather?.location?.region;
        setIsCity(currentCity);
        setIsState(currentRegion);
        setTemperature(weatherData.temp_c);
        setHumidity(weatherData.humidity);
        setWindSpeed(weatherData.wind_kph);
        setMoisture('33%');
      } catch (error) {
        console.error('Error fetching City/Region data:', error);
      }
    };
    fetchWeatherData();
  }, [weatherData]);
  const renderItem = ({ item }) => (
    <View
      style={{
        // width: '100%',
        // height: '100%',
        borderRadius: 6,
        paddingVertical: wp('2%'),
        paddingHorizontal: hp('2%'),
      }}>
      <View style={styles.blurviewstyle} />
      <Text style={styles.Topcauroseltext}>
        {isCity}, {isState}
      </Text>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginTop: '5%',
          justifyContent: 'space-between',
        }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            width: wp('30%'),
          }}>
          <Image
            style={{ width: wp('11%'), height: hp('6%'), resizeMode: 'contain' }}
            source={item.icon}
          />
          <View style={{ flexDirection: 'column' }}>
            <Text style={{ fontSize: 13, color: 'white' }}>{item.text}</Text>
            <Text style={styles.temperatureText}>{temperature}°C</Text>
          </View>
        </View>
        <View style={{ flexDirection: 'column' }}>
          <View style={{ flexDirection: 'row', marginTop: hp('0.5%') }}>
            <Image
              source={require('../../../assets/UpperArrow.png')}
              style={styles.UppDownArrow}
            />
            <Text style={styles.TempTextColor}>{temperature}°C</Text>
          </View>
          <View style={{ flexDirection: 'row', marginTop: hp('0.5%') }}>
            <Image
              source={require('../../../assets/DownArrow.png')}
              style={styles.UppDownArrow}
            />
            <Text style={styles.TempTextColor}>{temperature}°C</Text>
          </View>
        </View>
      </View>
      <View style={styles.innerview2}>
        <View>
          <Text style={styles.ValueText}>Humidity</Text>
          <Text style={styles.ValueData}>{humidity}%</Text>
        </View>
        <View>
          <Text style={styles.ValueText}>Wind</Text>
          <Text style={styles.ValueData}>{windSpeed} km/h</Text>
        </View>
        <View>
          <Text style={styles.ValueText}>Moisture</Text>
          <Text style={styles.ValueData}>{moisture}</Text>
        </View>
      </View>
    </View>
  );
  return (
    <>
      <Carousel
        loop
        vertical
        sliderHeight={hp('22%')}
        itemHeight={hp('21%')}
        data={carouselData}
        renderItem={renderItem}
        onSnapToItem={index => setActiveIndex(index)}
        autoplay={true}
        // autoplayDelay={4000}
        autoplayInterval={4000}
      />
      <Pagination
        dotsLength={carouselData.length}
        activeDotIndex={activeIndex}
        containerStyle={styles.paginationContainer}
        dotStyle={styles.activeDot}
        inactiveDotStyle={styles.inactiveDot}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    zIndex: 10,
    marginTop: hp('1%'),
    width: wp('57%'),
    height: hp('19.7%'),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(34, 34, 34, 0.7)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.35)',
    overflow: 'hidden',
  },
  blurviewstyle: {
    ...StyleSheet.absoluteFillObject,
    position: 'absolute',
    borderRadius: wp('2.5%'),
    backgroundColor: 'rgba(55, 59, 56, 0.55)',
    opacity: 1,
  },
  Topcauroseltext: {
    fontSize: wp('3.9%'),
    color: 'rgba(255, 255, 255, 1)',
  },
  paginationContainer: {
    alignSelf: 'flex-end',
    width: wp('1%'),
    height: hp('7%'),
    left: wp('8%'),
    top: hp('-12%'),
    transform: [{ rotate: '90deg' }],
    paddingVertical: 6,
  },
  activeDot: {
    width: wp('1.4%'),
    height: hp('0.7%'),
    borderRadius: 5,
    marginVertical: hp('1%'),
    backgroundColor: '#fff',
  },
  inactiveDot: {
    backgroundColor: '#D3D3D3',
    width: wp('2.8%'),
    height: hp('1.5%'),
  },
  UppDownArrow: {
    width: wp('3%'),
    height: hp('2.3%'),
    resizeMode: 'contain',
  },
  TempTextColor: {
    fontSize: wp('3%'),
    color: '#fff',
    marginLeft: wp('1%'),
  },
  innerview2: {
    flexDirection: 'row',
    width: wp('47%'),
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: hp('1%'),
  },
  ValueText: {
    fontSize: wp('2.8%'),
    color: 'rgba(255, 255, 255, 1)',
    textAlign: 'center',
  },
  ValueData: {
    fontSize: wp('3.9%'),
    color: 'rgba(255, 255, 255, 1)',
    textAlign: 'center',
    fontWeight: '600',
  },
  temperatureText: {
    fontSize: wp('6.5%'),
    fontWeight: '700',
    color: '#fff',
  },
});

export default SnapCarouselComponent;
