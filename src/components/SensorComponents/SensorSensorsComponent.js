import React, {useState} from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import HeaderComponent from '../headerComponent';
import FooterComponent from '../elements/footerComponent';
const SensorSensorsComponent = () => {
  const [activeButton, setActiveButton] = useState(1);
  const handleButtonpress = e => {
    setActiveButton(e);
  };
  return (
    <View style={styles.container}>
      <HeaderComponent DeleteImageView={false} title={'Sensor Monitoring'} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.frstMainView}>
          <Text style={styles.ConnectNetworkText}>Live Sensor Data Feed</Text>
          <Text style={styles.ConnectNetworkText2}>Real-time updates</Text>
        </View>
        <TouchableOpacity style={styles.tempchartDropDown}>
          <Text style={styles.Temperaturetext}>All Sensor Type</Text>
          <Image
            source={require('../../../assets/drowpDownImg.png')}
            style={styles.drowpdownimg}
          />
        </TouchableOpacity>
        <View style={styles.innerdaysViewStyle}>
          <TouchableOpacity
            onPress={() => handleButtonpress(1)}
            style={[
              styles.buttonViewUper,
              {
                backgroundColor: activeButton === 1 ? '#FFFFFF' : 'transparent',
              },
            ]}>
            <Text
              style={[
                styles.buttonTextUper,
                {color: activeButton === 1 ? '#000' : '#fff'},
              ]}>
              All
            </Text>
          </TouchableOpacity>
          <View style={styles.BorderLineStyle} />
          <TouchableOpacity
            onPress={() => handleButtonpress(2)}
            style={[
              styles.buttonViewUper,
              {
                backgroundColor: activeButton === 2 ? '#FFFFFF' : 'transparent',
              },
            ]}>
            <Text
              style={[
                styles.buttonTextUper,
                {color: activeButton === 2 ? '#000' : '#fff'},
              ]}>
              Normal
            </Text>
          </TouchableOpacity>
          <View style={styles.BorderLineStyle} />
          <TouchableOpacity
            onPress={() => handleButtonpress(3)}
            style={[
              styles.buttonViewUper,
              {
                backgroundColor: activeButton === 3 ? '#FFFFFF' : 'transparent',
              },
            ]}>
            <Text
              style={[
                styles.buttonTextUper,
                {color: activeButton === 3 ? '#000' : '#fff'},
              ]}>
              Warning
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.dropdowninnerstyle}>
          <View style={styles.rowContainer}>
            <View style={{flexDirection: 'row', alignContent: 'center'}}>
              <View style={styles.Dotstyle} />
              <Text style={styles.droopdownrightText}>ND-101</Text>
            </View>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={styles.droopdownrightText}>10 seconds ago</Text>
              <Image
                source={require('../../../assets/arrow-r-white.png')}
                style={styles.ImageStyle}
              />
            </View>
          </View>
          <View style={styles.ViewLineStyle} />
          <View style={styles.rowContainer}>
            <Text style={styles.droopdownleftText}>Location</Text>
            <Text style={styles.droopdownrightText}>
              Field B, Block Station 1
            </Text>
          </View>
          <View style={styles.rowContainer}>
            <Text style={styles.droopdownleftText}>Coordinate</Text>
            <Text style={styles.droopdownrightText}>
              35.6895° N, 139.6917° E
            </Text>
          </View>
          <View style={styles.rowContainer}>
            <Text style={styles.droopdownleftText}>Parameter</Text>
            <Text style={styles.droopdownrightText}>Soil Moisture</Text>
          </View>
          <View style={styles.rowContainer}>
            <Text style={styles.droopdownleftText}>Value</Text>
            <Text style={styles.droopdownrightText}>52% → 55%</Text>
          </View>
          <View style={styles.rowContainer}>
            <Text style={styles.droopdownleftText}>Status</Text>
            <Text
              style={[
                styles.droopdownrightText,
                {color: 'rgba(45, 181, 106, 1)'},
              ]}>
              Normal
            </Text>
          </View>
        </View>
        <View style={styles.dropdowninnerstyle}>
          <View style={styles.rowContainer}>
            <View style={{flexDirection: 'row', alignContent: 'center'}}>
              <View
                style={[styles.Dotstyle, {color: 'rgba(255, 214, 10, 1)'}]}
              />
              <Text style={styles.droopdownrightText}>ND-112</Text>
            </View>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={styles.droopdownrightText}>10 seconds ago</Text>
              <Image
                source={require('../../../assets/arrow-r-white.png')}
                style={styles.ImageStyle}
              />
            </View>
          </View>
          <View style={styles.ViewLineStyle} />
          <View style={styles.rowContainer}>
            <Text style={styles.droopdownleftText}>Location</Text>
            <Text style={styles.droopdownrightText}>
              Field B, Block Station 1
            </Text>
          </View>
          <View style={styles.rowContainer}>
            <Text style={styles.droopdownleftText}>Coordinate</Text>
            <Text style={styles.droopdownrightText}>
              35.6895° N, 139.6917° E
            </Text>
          </View>
          <View style={styles.rowContainer}>
            <Text style={styles.droopdownleftText}>Parameter</Text>
            <Text style={styles.droopdownrightText}>Soil Temperature</Text>
          </View>
          <View style={styles.rowContainer}>
            <Text style={styles.droopdownleftText}>Value</Text>
            <Text style={styles.droopdownrightText}>52% → 55%</Text>
          </View>
          <View style={styles.rowContainer}>
            <Text style={styles.droopdownleftText}>Status</Text>
            <Text
              style={[
                styles.droopdownrightText,
                {color: 'rgba(255, 214, 10, 1)'},
              ]}>
              Warning
            </Text>
          </View>
        </View>
        <View style={{height: hp('10%')}} />
      </ScrollView>
      <View style={styles.footerContainer}>
        <FooterComponent
          activeTab="sensorscreen"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: wp('100%'),
    backgroundColor: '#000',
    alignItems: 'center',
  },
  BorderLineStyle: {
    width: wp('0.45'),
    height: hp('3%'),
    backgroundColor: 'rgba(84, 84, 88, 0.65)',
    alignSelf: 'center',
  },
  frstMainView: {
    width: wp('90%'),
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  },
  ConnectNetworkText: {
    fontSize: wp('4.5%'),
    color: '#fff',
    fontWeight: '600',
    marginTop: hp('3%'),
    marginBottom: hp('2%'),
  },
  ConnectNetworkText2: {
    fontSize: wp('3.9%'),
    color: 'rgba(235, 235, 245, 0.6)',
    marginTop: hp('3%'),
    marginBottom: hp('2%'),
  },
  buttonViewUper: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0)',
    borderRadius: 5,
    paddingVertical: wp('1.5%'),
    width: wp('29%'),
  },
  tempchartDropDown: {
    width: wp('90%'),
    height: hp('4.3%'),
    borderRadius: 7,
    borderColor: '#EBEBF54D',
    borderWidth: 1,
    marginTop: hp('2%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp('4%'),
    alignItems: 'center',
  },
  Temperaturetext: {
    fontSize: wp('3.4%'),
    color: '#fff',
  },
  drowpdownimg: {
    width: wp('3%'),
    height: hp('1%'),
  },
  innerdaysViewStyle: {
    width: wp('90%'),
    flexDirection: 'row',
    marginTop: hp('2%'),
    justifyContent: 'space-evenly',
    borderWidth: 1,
    borderColor: '#EBEBF54D',
    borderRadius: 7,
    paddingVertical: wp('0.4%'),
    paddingHorizontal: wp('0.4%'),
  },
  buttonTextUper: {
    fontSize: 14,
    color: '#669839',
    alignSelf: 'center',
    textAlign: 'center',
    fontWeight: '600',
  },
  ButtonViewImage: {
    width: wp('5%'),
    height: hp('2.5%'),
    resizeMode: 'contain',
  },
  dropdowninnerstyle: {
    alignItems: 'center',
    width: wp('90%'),
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: 'rgba(84, 84, 88, 0.65)',
    borderRadius: wp('3%'),
    marginTop: hp('2%'),
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: wp('80%'),
    marginVertical: hp('1.5%'),
  },
  droopdownleftText: {
    color: 'rgba(235, 235, 245, 0.6)',
    fontSize: wp('3.9%'),
  },
  droopdownrightText: {
    color: '#fff',
    fontSize: wp('3.9%'),
  },
  ViewLineStyle: {
    width: wp('90%'),
    height: hp('0.2%'),
    backgroundColor: '#545458A6',
  },
  Dotstyle: {
    width: wp('2%'),
    height: hp('1%'),
    borderRadius: 7,
    backgroundColor: 'rgba(45, 181, 106, 1)',
    marginRight: wp('2%'),
    marginTop: hp('0.9%'),
  },
  ImageStyle: {
    width: wp('3%'),
    height: hp('1.5%'),
    resizeMode: 'contain',
    marginLeft: wp('2%'),
  },
  footerContainer: {
    position: 'absolute',
    flex: 1,
    bottom: 0,
    left: 0,
    right: 0,
  },
});
export default SensorSensorsComponent;
