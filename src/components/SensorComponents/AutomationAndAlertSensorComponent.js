import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const AutomationAndAlertSensorComponent = () => {
  const [activeButton, setActiveButton] = useState(1);
  const handleButtonpress = e => {
    setActiveButton(e);
  };
  return (
    <View style={styles.container}>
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
            Active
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
            Disabled
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.dropdowninnerstyle}>
        <View style={styles.rowContainer}>
          <View style={{flexDirection: 'row', alignContent: 'center'}}>
            <Text style={styles.droopdownrightText}>Sensor type</Text>
          </View>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Text style={styles.droopdownrightText}>
              Threshold / Action / Status
            </Text>
          </View>
        </View>
        <View style={styles.ViewLineStyle} />
        <View style={styles.rowContainer}>
          <View style={styles.rowContainer2}>
            <Text style={styles.droopdownleftText}>ND-303</Text>
            <Text style={styles.droopdownleftText2}>Soil moisture</Text>
          </View>
          <View style={styles.rowContainer3}>
            <View style={{flexDirection: 'row'}}>
              <Image
                source={require('../../../assets/UpperArrow.png')}
                style={styles.drowpdownimg}
              />
              <Text style={styles.droopdownleftText2}>75%</Text>
            </View>
            <View style={{flexDirection: 'row'}}>
              <Image
                source={require('../../../assets/DownArrow.png')}
                style={styles.drowpdownimg}
              />
              <Text style={styles.droopdownleftText2}>35%</Text>
            </View>
          </View>
          <View style={styles.rowContainer4}>
            <Text style={styles.droopdownleftText2}>Send alert</Text>
            <Text style={styles.droopdownleftText2}>
              Turn on/off irrigatiion
            </Text>
          </View>
        </View>
        <View style={styles.ViewLineStyle} />
        <View style={styles.rowContainer}>
          <View style={styles.rowContainer3}>
            <Text style={styles.droopdownleftText}>GW-002</Text>
            <Text style={styles.droopdownleftText2}>Battery</Text>
          </View>
          <View style={[styles.rowContainer3, {marginLeft: wp('13%')}]}>
            <View style={{flexDirection: 'row'}}>
              <Image
                source={require('../../../assets/UpperArrow.png')}
                style={styles.drowpdownimg}
              />
              <Text style={styles.droopdownleftText2}>75%</Text>
            </View>
            <View style={{flexDirection: 'row'}}>
              <Image
                source={require('../../../assets/DownArrow.png')}
                style={styles.drowpdownimg}
              />
              <Text style={styles.droopdownleftText2}>35%</Text>
            </View>
          </View>
          <View style={styles.rowContainer4}>
            <Text style={[styles.droopdownleftText2, {marginLeft: wp('2%')}]}>
              Send alert
            </Text>
          </View>
        </View>
        <View style={styles.ViewLineStyle} />
        <View style={styles.rowContainer}>
          <View style={styles.rowContainer2}>
            <Text style={styles.droopdownleftText}>GW-002</Text>
            <Text style={styles.droopdownleftText2}>Water pressure</Text>
          </View>
          <View style={styles.rowContainer3}>
            <View style={{flexDirection: 'row'}}>
              <Image
                source={require('../../../assets/UpperArrow.png')}
                style={styles.drowpdownimg}
              />
              <Text style={styles.droopdownleftText2}>75 PSI</Text>
            </View>
            <View style={{flexDirection: 'row'}}>
              <Image
                source={require('../../../assets/DownArrow.png')}
                style={styles.drowpdownimg}
              />
              <Text style={styles.droopdownleftText2}>30 PSI</Text>
            </View>
          </View>
          <View style={styles.rowContainer4}>
            <Text style={styles.droopdownleftText2}>Send alert</Text>
            <Text style={styles.droopdownleftText2}>Turn on/off Pump</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: wp('90%'),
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
    // paddingHorizontal: wp('10%'),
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
  rowContainer2: {
    width: wp('30%'),
  },
  rowContainer3: {
    width: wp('17%'),
  },
  rowContainer4: {
    width: wp('35%'),
  },
  droopdownleftText: {
    color: '#fff',
    fontSize: wp('3.9%'),
  },
  droopdownleftText2: {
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
    marginLeft: wp('2%'),
    marginTop: hp('0.9%'),
  },
  ImageStyle: {
    width: wp('3%'),
    height: hp('1.5%'),
    resizeMode: 'contain',
    marginLeft: wp('2%'),
  },
  drowpdownimg: {
    width: wp('3%'),
    height: hp('2%'),
    resizeMode: 'contain',
  },
});
export default AutomationAndAlertSensorComponent;
