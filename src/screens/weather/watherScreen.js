import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';
import HeaderComponent from '../../components/elements/headerComponent';
import CurrentWeather from '../../components/weatherHistory/CurrentWeather';
import WeatherStation from '../../components/weatherHistory/WeatherStation';
import ForecastComponent from '../../components/weatherHistory/ForecastComponent';
import ButtonComponent from '../../components/elements/buttonComponent';
import FooterComponent from '../../components/elements/footerComponent';
import arroeIcon from '../../../assets/leftarrowwhite.png';
import HistoryComponent from '../../components/weatherHistory/HistoryComponent';
const WeatherComponent = () => {
  const navigation = useNavigation();
  const [selectedWeatherButton, setSelectedWeatherButton] =
    useState('Current W.');
  const weatherButton = [
    {
      name: 'Current W.',
      component: <CurrentWeather />,
    },
    {
      name: 'Station W.',
      component: <WeatherStation />,
    },
    {
      name: 'Forecast',
      component: <ForecastComponent />,
    },
    {
      name: 'History',
      component: <HistoryComponent />,
    },
  ];
  const renderWeatherButtons = weatherButton.map((item, index) => (
    <ButtonComponent
      borderRadius={7}
      paddingHorizontal={'3.2%'}
      paddingVertical={'8%'}
      fontWeight={700}
      textAlign={'center'}
      fontSize={14}
      onPress={() => setSelectedWeatherButton(item.name)}
      key={index}
      Buttontitle={item.name}
      component={item.component}
      backgroundColor={
        item.name == selectedWeatherButton ? '#FFFFFF' : '#7676803D'
      }
      color={item.name == selectedWeatherButton ? '#000' : '#ffff'}
    />
  ));
  return (
    <View style={styles.contaniner}>
      <HeaderComponent
        arrowIcon={arroeIcon}
        title="Weather"
        position={'relative'}
        onPressGoback={() => navigation.goBack()}
      />
      <View style={styles.innerdaysViewStyle}>{renderWeatherButtons}</View>
      {weatherButton.map(item => {
        if (item.name == selectedWeatherButton) {
          return <View key={item.name}>{item.component}</View>;
        }
      })}
      <View style={{ alignSelf: 'center', position: 'absolute', bottom: 0 }}>
        <FooterComponent activeTab="weatherhistory" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  contaniner: {
    backgroundColor: '#000',
    flex: 1,
    alignItems: 'center',
  },
  innerdaysViewStyle: {
    width: wp('94%'),
    flexDirection: 'row',
    borderRadius: 2,
    marginTop: hp('2%'),
    justifyContent: 'space-evenly',
  },
});
export default WeatherComponent;
