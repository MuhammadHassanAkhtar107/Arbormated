import React, {use, useCallback, useEffect} from 'react';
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

const windowWidth = Dimensions.get('window').width;
const FOOTER_ITEMS = [
  {
    screen: 'weatherhistory',
    icon: require('../../../assets/WeatherFooterGrayIcon.png'),
    text: 'Weather',
    activeIcon: require('../../../assets/WeatherFooterGreenIcon.png'),
  },
  {
    screen: 'sensorscreen',
    icon: require('../../../assets/SensorFooterGrayIcon.png'),
    text: 'Sensors',
    activeIcon: require('../../../assets/SensorFooterGreenIcon.png'),
  },
  {
    screen: 'automationirrigationmanagement',
    icon: require('../../../assets/IrrigationFooterGrayIcon.png'),
    text: 'Irrigation',
    activeIcon: require('../../../assets/IrrigationFooterGreenIcon.png'),
  },
  {
    screen: 'map',
    icon: require('../../../assets/FieldFooterGrayIcon.png'),
    text: 'Fields',
    activeIcon: require('../../../assets/FieldFooterGreenIcon.png'),
  },
  {
    screen: 'profile',
    icon: require('../../../assets/MoreFooterGrayIcon.png'),
    text: 'More',
    activeIcon: require('../../../assets/more-icon-green.png'),
  },
];

const FooterComponent = ({activeTab = 'map'}) => {
  const navigation = useNavigation();

  const handlePress = useCallback(
    screen => {
      navigation.navigate(screen);
    },
    [navigation],
  );

  return (
    <View style={styles.container}>
      <View style={styles.bottombar}>
        {FOOTER_ITEMS.map(item => {
          const isActive = activeTab === item.screen;
          return (
            <TouchableOpacity
              key={item.text}
              onPress={() => handlePress(item.screen)}
              style={styles.weatherView}>
              <Image
                style={[
                  styles.bottomicon,
                  item.text === 'Weather' && styles.weatherIcon,
                ]}
                source={isActive ? item.activeIcon : item.icon}
              />
              <Text
                style={[
                  styles.FooterWeathertxt,
                  isActive ? styles.activeText : styles.inactiveText,
                ]}>
                {item.text}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: windowWidth,
    height: hp('8%'),
    backgroundColor: '#17181C',
    shadowColor: 'rgba(34, 34, 34, 0.4)',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 6,
  },
  bottombar: {
    flexDirection: 'row',
    alignSelf: 'center',
    width: windowWidth / 1.01,
    justifyContent: 'space-between',
    borderRadius: 30,
    marginTop: hp('2.1%'),
    paddingHorizontal: wp('4%'),
  },
  bottomicon: {
    height: hp('2.7%'),
    width: hp('2.7%'),
    resizeMode: 'contain',
  },
  weatherIcon: {
    height: hp('2.7%'),
    width: hp('2.7%'),
    marginTop: -2,
  },
  weatherView: {
    width: wp('17%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  FooterWeathertxt: {
    fontSize: wp('3.6%'),
    marginTop: hp('0.5%'),
  },
  activeText: {
    color: 'rgba(45, 181, 106, 1)',
  },
  inactiveText: {
    color: 'rgba(235, 235, 245, 0.6)',
  },
});

export default FooterComponent;
