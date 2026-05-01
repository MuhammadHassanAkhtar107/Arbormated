import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Image,
} from 'react-native';
import Modal from 'react-native-modal';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import Mapfooter from '../elements/mapFooterComponent';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import WeatherStation from './WeatherStation';
import WeatherStationsne from './weatherStationsne';
import HeaderComponent from '../elements/headerComponent';
import CurrentWeather from './CurrentWeather';
import { BlurView } from '@react-native-community/blur';
import HeaderComponent2 from '../elements/HeaderComponent2';
import ForecastComponent from './ForecastComponent';
import HistoryComponent from './HistoryComponent';

const windowWidth = Dimensions.get('window').width;
const WeatherComponent = () => {
  const navigation = useNavigation();

  const [activeButton, setActiveButton] = useState(1);
  const [weatherNE, setWeatherNE] = useState(false);
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => { }, [activeButton]);
  const handleButtonpress = e => {
    setActiveButton(e);
  };

  const openAddWeatherModal = () => {
    setOpenModal(true);
  };
  const closeModal = () => {
    setOpenModal(false);
  };
  useFocusEffect(
    React.useCallback(() => {
      setOpenModal(false);
    }, []),
  );

  return (
    <View style={styles.Contaniner}>
      {!(activeButton === 2 && weatherNE === true) ? (
        <HeaderComponent
          title={
            activeButton === 1
              ? 'Weather'
              : activeButton === 2
                ? 'Weather Station'
                : activeButton === 3
                  ? 'Forecast'
                  : 'History'
          }
          DeleteImageView={false}
          titleAlign={wp('43%')}
          openAddNewModal={openAddWeatherModal}
          notificationMarginleft={wp('28%')}
        />
      ) : (
        <HeaderComponent2
          HeaderText="Weather Station NW"
          onBackPress={() => setWeatherNE(false)}
        />
      )}
      <View style={styles.innerdaysViewStyle}>
        <TouchableOpacity
          onPress={() => handleButtonpress(1)}
          style={[
            styles.buttonViewUper,
            {
              backgroundColor: activeButton === 1 ? '#FFFFFF' : '#7676803D',
            },
          ]}>
          <Text
            style={[
              styles.buttonTextUper,
              { color: activeButton === 1 ? '#000' : '#fff' },
            ]}>
            Current W.
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => handleButtonpress(2)}
          style={[
            styles.buttonViewUper,
            {
              backgroundColor: activeButton === 2 ? '#FFFFFF' : '#7676803D',
            },
          ]}>
          <Text
            style={[
              styles.buttonTextUper,
              { color: activeButton === 2 ? '#000' : '#fff' },
            ]}>
            Station W.
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => handleButtonpress(3)}
          style={[
            styles.buttonViewUper,
            {
              backgroundColor: activeButton === 3 ? '#FFFFFF' : '#7676803D',
            },
          ]}>
          <Text
            style={[
              styles.buttonTextUper,
              { color: activeButton === 3 ? '#000' : '#fff' },
            ]}>
            Forecast
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => handleButtonpress(4)}
          style={[
            styles.buttonViewUper,
            {
              backgroundColor: activeButton === 4 ? '#FFFFFF' : '#7676803D',
            },
          ]}>
          <Text
            style={[
              styles.buttonTextUper,
              { color: activeButton === 4 ? '#000' : '#fff' },
            ]}>
            History
          </Text>
        </TouchableOpacity>
      </View>
      {activeButton === 1 && (
        <>
          <CurrentWeather />
        </>
      )}
      {activeButton === 2 && weatherNE === false && (
        <WeatherStation handleNewone={() => setWeatherNE(true)} />
      )}
      {activeButton === 2 && weatherNE === true && <WeatherStationsne />}
      {activeButton === 3 && <ForecastComponent />}
      {activeButton === 4 && <HistoryComponent />}
      <Modal
        visible={openModal}
        transparent={true}
        animationType="slide"
        onBackdropPress={closeModal}
        backdropOpacity={0.5}
        style={styles.ModalStyle}>
        <View style={styles.modalMainView}>
          <BlurView style={styles.blurView} blurType="light" blurAmount={10} />
          <TouchableOpacity
            style={styles.FirstInnerModalView}
            onPress={() => navigation.navigate('addnewweatherscreen')}>
            <Image
              source={require('../../../assets/PlusSign.png')}
              style={styles.modalimagstyle}
            />
            <Text style={styles.Modaltextstyle}>Add Weather Station</Text>
          </TouchableOpacity>
          <View style={styles.modalSecondView} />
          <TouchableOpacity style={styles.FirstInnerModalView}>
            <Image
              source={require('../../../assets/RefreshLoaderWhite.png')}
              style={styles.modalimagstyle}
            />
            <Text style={styles.Modaltextstyle}>Refresh</Text>
          </TouchableOpacity>
        </View>
      </Modal>

      <View style={{ alignSelf: 'center', position: 'absolute', bottom: 0 }}>
        <Mapfooter
          weatherIcon={require('../../../assets/WeatherFooterGreenIcon.png')}
          sensorIcon={require('../../../assets/SensorFooterGrayIcon.png')}
          irrigationIcon={require('../../../assets/IrrigationFooterGrayIcon.png')}
          FieldsIcon={require('../../../assets/FieldFooterGrayIcon.png')}
          MoreIcon={require('../../../assets/MoreFooterGrayIcon.png')}
          WeatherTextColor={'rgba(45, 181, 106, 1)'}
          SensorTextColor={'rgba(235, 235, 245, 0.6)'}
          IrrigationTextColor={'rgba(235, 235, 245, 0.6)'}
          FieldTextColor={'rgba(235, 235, 245, 0.6)'}
          MoreTextColor={'rgba(235, 235, 245, 0.6)'}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  Contaniner: {
    backgroundColor: '#000',
    flex: 1,
    alignItems: 'center',
  },
  comingSoon: {
    height: hp('23%'),
    width: wp('60%'),
    alignSelf: 'center',
    resizeMode: 'contain',
  },
  textStyle: {
    fontSize: hp('2.3%'),
    alignSelf: 'center',
    fontWeight: '600',
    color: '#2A5235',
    marginTop: 20,
  },
  iconContainer: {
    width: 50,
    height: 50,
    backgroundColor: '#404040',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconStyle: {
    width: 30,
    height: 30,
  },
  headerText: {
    fontSize: 23,
    color: 'white',
    paddingBottom: hp('1.2%'),
  },
  crossView: {
    height: hp('4%'),
    width: wp('9%'),
    position: 'absolute',
    top: 1,
    right: 1,
    zIndex: 30,
    alignItems: 'flex-end',
  },
  buttonView: {
    width: wp('30%'),
    height: hp('5.4%'),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25,
    backgroundColor: 'rgba(0,0,0,0)',
  },
  buttonText: {
    fontSize: 16,
    color: '#669839',
    alignSelf: 'center',
    textAlign: 'center',
  },
  activeButton: {
    backgroundColor: '#669839',
  },
  activeText: {
    color: '#EEF7E7',
  },
  chartStyle: {
    bottom: hp('4%'),
    marginLeft: -10,
    position: 'absolute',
  },
  comparingtxtView: {
    marginTop: hp('1%'),
    marginLeft: wp('5%'),
    flexDirection: 'column',
  },
  icontxtstyle: {
    width: wp('90%'),
    height: hp('10%'),
    flexDirection: 'row',
    marginTop: hp('1%'),
    justifyContent: 'space-between',
    marginLeft: wp('4%'),
  },
  plusImgStyle: {
    width: wp('9%'),
    height: hp('8%'),
    backgroundColor: '#EEF7E7',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 7,
    marginRight: wp('2%'),
  },
  FirstBox: {
    width: wp('22%'),
    height: hp('8%'),
    paddingLeft: wp('1.5%'),
    justifyContent: 'center',
    backgroundColor: '#669839',
    borderRadius: 10,
    marginRight: wp('2%'),
  },
  secondBox: {
    width: wp('22%'),
    height: hp('8%'),
    paddingLeft: wp('1.5%'),
    justifyContent: 'center',
    backgroundColor: '#2C7FB8',
    borderRadius: 10,
    marginRight: wp('2%'),
  },
  txtfirst: {
    fontSize: 15,
    color: 'white',
    padding: 5,
  },
  txtsecond: {
    fontSize: 18,
    color: 'white',
    textAlign: 'center',
  },
  cross: {
    height: hp('1.5%'),
    width: hp('1.5%'),
  },
  uperView: {
    height: hp('7.5%'),
    width: windowWidth,
    backgroundColor: '#000',
    overflow: 'hidden',
  },
  daysViewStyle: {
    alignItems: 'center',
    marginTop: -hp('5.44%'),
    alignSelf: 'center',
  },
  innerdaysViewStyle: {
    width: wp('94%'),
    flexDirection: 'row',
    borderRadius: 2,
    marginTop: hp('2%'),
    justifyContent: 'space-evenly',
  },
  buttonViewFirst: {
    width: wp('6%'),
    height: hp('4.8%'),
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderColor: '#7D7D7D',
  },
  buttonViewUper: {
    paddingHorizontal: '2.6%',
    paddingVertical: '2%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0)',
    borderRadius: 7,
  },
  buttonTextUper: {
    fontSize: 14,
    color: '#669839',
    alignSelf: 'center',
    textAlign: 'center',
    fontWeight: '600',
  },
  InerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: hp('2.75%'),
  },
  AllStyle: {
    width: wp('29%'),
    height: hp('3.3%'),
    alignSelf: 'center',
    backgroundColor: '#fff',
    borderRadius: 6,
    marginLeft: wp('3.2%'),
    borderWidth: 0.6,
    justifyContent: 'center',
  },
  UnresolvedStyle: {
    width: wp('29%'),
    height: hp('3.3%'),
    alignSelf: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    borderRadius: 6,
    borderWidth: 0.6,
  },
  ResolvedStyle: {
    width: wp('29%'),
    height: hp('3.3%'),
    alignSelf: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    marginRight: wp('3.2%'),
    borderRadius: 6,
    borderWidth: 0.6,
  },
  legendContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    // justifyContent: 'flex-end',
    marginVertical: hp('3%'),
    marginLeft: wp('20%'),
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: wp('1.5%'),
  },
  legendLine: {
    width: wp('4%'),
    height: hp('0.3%'),
    marginRight: wp('0.8%'),
  },
  legendLabel: {
    fontSize: 13,
    color: '#333',
  },
  ModalStyle: {
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    marginTop: hp('7.5%'),
    marginRight: wp('5%'),
  },
  modalMainView: {
    width: wp('60%'),
    height: hp('12%'),
    backgroundColor: 'transparent',
    borderRadius: 15,
    overflow: 'hidden',
    flexDirection: 'column',
    opacity: 100,
  },
  modalSecondView: {
    width: wp('100%'),
    height: hp('0.1%'),
    backgroundColor: 'rgba(37, 37, 37, 0.5)',
  },
  modalimagstyle: {
    width: wp('4%'),
    height: hp('2%'),
    resizeMode: 'contain',
  },
  Modaltextstyle: {
    color: '#fff',
    fontSize: hp('2%'),
    marginLeft: wp('3%'),
  },
  FirstInnerModalView: {
    width: wp('100%'),
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  blurView: {
    // ...StyleSheet.absoluteFillObject, // Make it cover the modal background
    position: 'absolute',
    width: wp('100%'),
    height: hp('13%'),
    borderRadius: 100,
  },
});
export default WeatherComponent;
