import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Touchable,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import ButtonComponent from '../components/buttonComponent';
import HeaderComponent2 from '../components/HeaderComponent2';
import GreenLines from '../components/IrrigationGreenLinesComponent';

function InitialParameterScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <HeaderComponent2
        HeaderText="Initial Parameter"
        onBackPress={() => navigation.goBack()}
        lineBottom={false}
      />
      <GreenLines activeButton={3} />
      <View style={{marginTop: hp('3%')}}>
        <View style={styles.TempStationViewStyles1}>
          <Text style={styles.leftTextStyle1}>Required soil moisture</Text>
          <View style={styles.RightFieldStyle1}>
            <View style={styles.rigthFiledLeftView1}>
              <Image
                source={require('../../assets/pressure_small.png')}
                style={styles.FieldIconStyle}
              />
              <Text style={styles.FieldText}>60</Text>
            </View>
            <Text style={styles.FieldText}>%</Text>
          </View>
        </View>
        <View style={styles.TempStationViewStyles1}>
          <Text style={styles.leftTextStyle1}>Required water pressure</Text>
          <View style={styles.RightFieldStyle1}>
            <View style={styles.rigthFiledLeftView1}>
              <Image
                source={require('../../assets/water_drop_2.png')}
                style={styles.FieldIconStyle}
              />
              <Text style={styles.FieldText}>30</Text>
            </View>
            <Text style={styles.FieldText}>PSI</Text>
          </View>
        </View>
        <View style={styles.TempStationViewStyles1}>
          <Text style={styles.leftTextStyle1}>Required water pressure</Text>
          <View style={styles.RightFieldStyle1}>
            <View style={styles.rigthFiledLeftView1}>
              <Image
                source={require('../../assets/water_drop_2.png')}
                style={styles.FieldIconStyle}
              />
              <Text style={styles.FieldText}>10000</Text>
            </View>
            <Text style={styles.FieldText}>gal/day</Text>
          </View>
        </View>
      </View>
      <View style={styles.ViewTime}>
        <Text style={styles.arrowText1}>Block Irrigation Time & Controls</Text>
        <View style={styles.ViewLineStyle} />
        <View style={styles.TempStationViewStyles1}>
          <Text style={styles.leftTextStyle1}>Start Time</Text>
          <View style={styles.RightFieldStyle1}>
            <View style={styles.rigthFiledLeftView1}>
              <Image
                source={require('../../assets/clock-1.png')}
                style={styles.FieldIconStyle}
              />
              <Text style={styles.FieldText}>11:30</Text>
            </View>
            <TouchableOpacity>
              <Image
                source={require('../../assets/keyboard_arrow_down.png')}
                style={styles.FieldIconStyle}
              />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.TempStationViewStyles1}>
          <Text style={styles.leftTextStyle1}>End Time</Text>
          <View style={styles.RightFieldStyle1}>
            <View style={styles.rigthFiledLeftView1}>
              <Image
                source={require('../../assets/clock-3.png')}
                style={styles.FieldIconStyle}
              />
              <Text style={styles.FieldText}>02:00</Text>
            </View>
            <TouchableOpacity>
              <Image
                source={require('../../assets/keyboard_arrow_down.png')}
                style={styles.FieldIconStyle}
              />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.TempStationViewStyles1}>
          <Text style={styles.leftTextStyle1}>Total Time</Text>
          <View style={styles.RightFieldStyle1}>
            <View style={styles.rigthFiledLeftView1}>
              <Image
                source={require('../../assets/clock-3.png')}
                style={styles.FieldIconStyle}
              />
              <Text style={styles.FieldText}>2h30m</Text>
            </View>
          </View>
        </View>
      </View>
      <ButtonComponent
        iconImage={require('../../assets/right_arrow.png')}
        Buttontitle={'Next'}
        borderColor={'rgba(235, 235, 245, 0.3)'}
        borderRadius={wp('2%')}
        color={'#000'}
        flexDirection={'row'}
        justifyContent={'center'}
        width={wp('92%')}
        padding={wp('4%')}
        marginTop={hp('3%')}
        backgroundColor={'#fff'}
        fontSize={wp('3.9%')}
        onPress={() => navigation.navigate('irrigationsummaryscreen')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    alignItems: 'center',
  },
  buttonImage: {
    width: wp('6%'),
    height: hp('2%'),
    resizeMode: 'contain',
    marginLeft: hp('1%'),
  },
  buttonText: {
    color: 'black',
    fontSize: hp('2%'),
    fontWeight: '600',
  },
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: wp('4%'),
    borderRadius: 10,
    marginTop: hp('4%'),
    justifyContent: 'center',
  },
  ViewLineStyle: {
    width: wp('30%'),
    height: hp('0.3'),
    backgroundColor: '#545458A6',
    bottom: hp('1%'),
    left: wp('62%'),
    zIndex: 10,
  },
  ViewTime: {
    marginTop: hp('0%'),
  },
  leftTextStyle1: {
    color: '#EBEBF599',
    // marginLeft: wp('2%'),
    fontSize: 14,
    fontWeight: '400',
  },
  TempStationViewStyles1: {
    width: wp('92%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    // alignItems:'center'
    marginTop: hp('1%'),
  },
  RightFieldStyle1: {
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

  FieldText: {
    fontSize: hp('1.5%'),
    color: '#FFFFFF',
  },
  rigthFiledLeftView1: {
    flexDirection: 'row',
    width: '30%',
    justifyContent: 'space-between',
    // alignItems: 'center',
  },
  FieldIconStyle: {
    width: wp('4%'),
    height: hp('2%'),
    resizeMode: 'contain',
  },
  topLeftIcon: {
    marginLeft: wp('5%'),
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp('2%'),
  },
  arrowImage: {
    width: wp('10%'),
    height: hp('5%'),
    left: wp('1%'),
    resizeMode: 'contain',
  },
  arrowText1: {
    color: 'white',
    fontSize: hp('2%'),
    // left: wp('1%'),
  },
});

export default InitialParameterScreen;
