import React, {useCallback, useState} from 'react';
import {
  View,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Text,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import CustomAlert from './customAlertComponent';

const windowWidth = Dimensions.get('window').width;

const Mapfooter = ({
  weatherIcon,
  sensorIcon,
  irrigationIcon,
  FieldsIcon,
  MoreIcon,
  WeatherTextColor,
  SensorTextColor,
  IrrigationTextColor,
  MoreTextColor,
  FieldTextColor,
}) => {
  const navigation = useNavigation();
  const [showAlert, setShowAlert] = useState(false);
  const [changeImage, setChangeImage] = useState(false);
  const ConvertImage = e => {
    setChangeImage(e);
  };

  const handlePress = useCallback(
    (screen, imageIndex) => {
      setChangeImage(imageIndex);

      navigation.navigate(screen);
    },
    [navigation],
  );
  return (
    <View
      style={{
        width: windowWidth,
        height: windowWidth < 420 ? hp('8%') : hp('8%'),
        alignSelf: 'center',
        zIndex: 35,
        backgroundColor: '#17181C',
        shadowColor: 'rgba(34, 34, 34, 0.4)',
        shadowOffset: {width: 0, height: 4},
        shadowOpacity: 0.5,
        shadowRadius: 4,
        elevation: 6,
      }}>
      <View style={styles.bottombar}>
        <TouchableOpacity
          onPress={() => handlePress('weatherhistory', 1)}
          style={styles.weatherView}>
          <Image
            style={[
              styles.bottomicon,
              {height: hp('2.7%'), width: hp('2.7%'), marginTop: -2},
            ]}
            source={weatherIcon}
          />
          <Text
            style={[
              styles.FooterWeathertxt,
              {
                color: WeatherTextColor,
              },
            ]}>
            Weather
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate('sensorscreen')}
          // onPress={() => navigation.navigate('sensorsensorssomponent')}
          style={styles.weatherView}>
          <Image
            style={[styles.bottomicon, {height: hp('2.7%'), width: hp('2.7%')}]}
            source={sensorIcon}
          />
          <Text
            style={[
              styles.FooterWeathertxt,
              {
                color: SensorTextColor,
              },
            ]}>
            Sensors
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => handlePress('automationirrigationmanagement', 3)}
          style={styles.weatherView}>
          <Image
            style={[styles.bottomicon, {height: hp('2.7%'), width: hp('2.7%')}]}
            source={irrigationIcon}
          />
          <Text
            style={[
              styles.FooterWeathertxt,
              {
                color: IrrigationTextColor,
              },
            ]}>
            Irrigation
          </Text>
        </TouchableOpacity>
        {/* <TouchableOpacity onPress={() => navigation.navigate('calender')}>
          <Image
            style={[styles.bottomicon, {height: hp('3.1%'), width: hp('3.1%')}]}
            source={require('../../assets/calendar-icon.png')}
          />
        </TouchableOpacity> */}

        <TouchableOpacity
          onPress={() => {
            ConvertImage(4);
            navigation.navigate('map');
          }}
          style={styles.weatherView}>
          <Image
            style={[styles.bottomicon, {height: hp('2.7%'), width: hp('2.7%')}]}
            source={FieldsIcon}
          />
          <Text
            style={[
              styles.FooterWeathertxt,
              {
                color: FieldTextColor,
              },
            ]}>
            Fields
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            ConvertImage(4);
            navigation.navigate('profile');
          }}
          style={styles.weatherView}>
          <Image style={[styles.bottomicon]} source={MoreIcon} />
          <Text
            style={[
              styles.FooterWeathertxt,
              {
                color: MoreTextColor,
              },
            ]}>
            More
          </Text>
        </TouchableOpacity>

        {/* <TouchableOpacity
          onPress={() => navigation.navigate('carouselsetting')}>
          <Image
            style={[styles.bottomicon]}
            source={require('../../assets/carousel.png')}
          />
        </TouchableOpacity> */}
        {/* <TouchableOpacity style={{zIndex: 6}} onPress={onPressSetting}>
          <Image
            style={styles.bottomicon}
            source={require('../../assets/setting-icon.png')}
          />
        </TouchableOpacity> */}
      </View>
      <CustomAlert
        visible={showAlert}
        title="Alert!"
        message="kindly define the purpose of this icon"
        onClose={() => setShowAlert(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  bottombar: {
    flexDirection: 'row',
    alignSelf: 'center',
    width: windowWidth / 1.01,
    // height: 90,
    justifyContent: 'space-between',
    borderRadius: 30,
    marginTop: hp('2.1%'),
    paddingHorizontal: wp('4%'),
    zIndex: 20,
  },
  bottomicon: {
    height: hp('3%'),
    width: hp('3%'),
    flexDirection: 'row',
    resizeMode: 'contain',
  },
  weatherView: {
    width: wp('17%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  FooterWeathertxt: {
    fontSize: wp('3.6%'),
    marginTop: hp('0.5%'),
    // color: 'rgba(235, 235, 245, 0.6)',
  },
});

export default Mapfooter;
