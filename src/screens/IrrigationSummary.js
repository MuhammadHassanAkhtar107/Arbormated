import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  ImageBackground,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useNavigation} from '@react-navigation/native';
import ButtonComponent from '../components/buttonComponent';
import TextInputSimple from '../components/textinputSimpleComponent';
import HeaderComponent2 from '../components/HeaderComponent2';
import GreenLines from '../components/IrrigationGreenLinesComponent';

const IrrigationSummaryScreen = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <HeaderComponent2
        HeaderText="Summary"
        onBackPress={() => navigation.goBack()}
        lineBottom={false}
      />
      <GreenLines activeButton={4} />
      <ScrollView>
        <Text style={styles.heading}>Station Summary</Text>
        <View style={styles.contentContainer}>
          <Text style={styles.subheading}>Name & Connectivity</Text>
          <View style={styles.TempStationViewStyles}>
            <Text style={styles.leftTextStyle}>Station name / ID</Text>

            <Text style={styles.rightTextStyle}>Block Station 1 (BS-001)</Text>
          </View>
          <View style={styles.ViewLineStyle} />
          <View style={styles.TempStationViewStyles}>
            <Text style={styles.leftTextStyle}>Connected pump</Text>

            <Text style={styles.rightTextStyle}>Pump Station 1 (PS-001)</Text>
          </View>
          <View style={styles.ViewLineStyle} />
          <View style={styles.TempStationViewStyles}>
            <Text style={styles.leftTextStyle}>Connected turbine</Text>

            <Text style={styles.rightTextStyle}>
              Turbine Station 1 (TS-001)
            </Text>
          </View>
          <View style={styles.ViewLineStyle} />
        </View>
        <Text style={styles.heeading}>Block Sensor Required</Text>
        <View style={styles.linecontainer}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'space-between',
              marginBottom: hp('3%'),
            }}>
            <Image
              source={require('../../assets/check.png')}
              style={styles.Image1}
            />
            <Text style={styles.subbheading}>Soil Moisture (%)</Text>
            <View style={styles.lineelement1}></View>
          </View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'space-between',
              marginBottom: hp('3%'),
            }}>
            <Image
              source={require('../../assets/check.png')}
              style={styles.Image1}
            />
            <Text style={styles.subbheading}>Soil Temperature (°C)</Text>
            <View style={styles.lineelement2}></View>
          </View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'space-between',
              marginBottom: hp('3%'),
            }}>
            <Image
              source={require('../../assets/close.png')}
              style={styles.Image1}
            />
            <Text style={styles.subbheading}> Soil Water Tension (kPa)</Text>
            <View style={styles.lineelement3}></View>
          </View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'space-between',
              marginBottom: hp('2%'),
            }}>
            <Image
              source={require('../../assets/check.png')}
              style={styles.Image1}
            />
            <Text style={styles.subbheading}>Water Pressure (PSI)</Text>
          </View>
        </View>
        <Text style={styles.arrowText1}>Initial Parameter</Text>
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
          <Text style={styles.leftTextStyle1}>Required water usage</Text>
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
        <View style={styles.ViewTime}>
          <Text style={styles.arrowText1}>
            Block Irrigation Time & Controls
          </Text>
          <View style={styles.ViewLineStyle1} />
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
                <Text style={styles.FieldText}>2h 30m</Text>
              </View>
            </View>
          </View>
        </View>
        <Text style={styles.LocationFieldText}>Location Field / Station</Text>
        <ImageBackground
          source={require('../../assets/basemap-icon.png')}
          style={styles.ImageBackgroundStyle}>
          <Text style={{fontsize: wp('3%'), color: '#fff'}}>N/A</Text>
          <Image
            source={require('../../assets/BlueLocationIcon.png')}
            style={styles.ImageStyle}
          />
        </ImageBackground>
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <View>
            <Text style={styles.latiLongText}>Latitude</Text>
            <TextInputSimple
              backgroundColor={'rgba(118, 118, 128, 0.24)'}
              width={wp('45%')}
              height={hp('5.9%')}
              borderWidth={1}
              borderColor={'rgba(84, 84, 88, 0.65)'}
              borderRadius={wp('3%')}
              marginTop={hp('1.5%')}
              color={'#fff'}
            />
          </View>
          <View>
            <Text style={styles.latiLongText}>Longitude</Text>
            <TextInputSimple
              backgroundColor={'rgba(118, 118, 128, 0.24)'}
              width={wp('45%')}
              height={hp('5.9%')}
              borderWidth={1}
              borderColor={'rgba(84, 84, 88, 0.65)'}
              borderRadius={wp('3%')}
              marginTop={hp('1.5%')}
              color={'#fff'}
            />
          </View>
        </View>
        <View style={styles.buttonContainer}>
          <ButtonComponent
            width={wp('43%')}
            padding={wp('3%')}
            color={'#FF453A'}
            Buttontitle={'Cancel'}
            borderColor={'#FF453f'}
            borderWidth={1}
            borderRadius={hp('1%')}
            textAlign={'center'}
            fontSize={hp('2%')}
          />
          <ButtonComponent
            width={wp('43%')}
            padding={wp('3%')}
            color={'#000'}
            Buttontitle={'Add Station'}
            backgroundColor={'rgba(45, 181, 106, 1)'}
            borderRadius={hp('1%')}
            textAlign={'center'}
            fontSize={hp('2%')}
          />
        </View>
        <View style={{height: hp('13%')}} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    alignItems: 'center',
  },
  FieldText: {
    fontSize: hp('1.5%'),
    color: '#FFFFFF',
  },
  rigthFiledLeftView1: {
    flexDirection: 'row',
    width: '35%',
    justifyContent: 'space-between',
  },
  ViewLineStyle: {
    width: wp('90%'),
    height: hp('0.1'),
    backgroundColor: '#545458A6',
    marginTop: hp('2%'),
  },
  ViewLineStyle1: {
    width: wp('26%'),
    height: hp('0.1'),
    left: wp('62%'),
    backgroundColor: '#545458A6',
    marginTop: hp('2%'),
    zIndex: 10,
  },
  leftTextStyle1: {
    color: '#EBEBF599',
    fontSize: wp('3.9%'),
    fontWeight: '400',
  },
  topLeftIcon: {
    marginTop: hp('8%'),
    marginLeft: wp('4%'),
  },
  LocationFieldText: {
    fontSize: 14,
    color: '#fff',
    marginTop: hp('3%'),
  },
  ImageBackgroundStyle: {
    width: '100%',
    resizeMode: 'contain',
    borderRadius: wp('3%'),
    marginTop: hp('1%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  ImageStyle: {
    width: '12%',
    height: '10%',
    resizeMode: 'contain',
    padding: wp('6%'),
  },
  latiLongText: {
    fontsize: wp('4%'),
    fontWeight: '600',
    color: '#fff',
    marginTop: hp('3%'),
  },
  buttonContainer: {
    flexDirection: 'row',
    width: wp('90%'),
    justifyContent: 'space-between',
    marginTop: hp('3%'),
  },
  redButton: {
    backgroundColor: '#000',
    borderColor: '#FF453A',
    borderRadius: 10,
    width: wp('35%'),
    paddingVertical: hp('1.5%'),
    borderWidth: 1,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  greenButton: {
    backgroundColor: '#2DB56A',
    width: wp('35%'),
    paddingVertical: hp('1.5%'),
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#000',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  buttonText1: {
    color: '#FF453A',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  TempStationViewStyles1: {
    width: wp('90%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp('1%'),
  },
  RightFieldStyle1: {
    width: wp('37%'),
    justifyContent: 'space-between',
    backgroundColor: '#78788052',
    flexDirection: 'row',
    padding: '2%',
    paddingHorizontal: '2%',
    height: '90%',
    alignItems: 'center',
    borderRadius: 5,
  },
  lineelement1: {
    width: wp('80%'),
    height: hp('0.1%'),
    borderWidth: 0.6,
    borderColor: '#545458A6',
    top: hp('2%'),
    right: wp('50%'),
  },
  lineelement2: {
    width: wp('80%'),
    height: hp('0.1%'),
    borderWidth: 0.6,
    borderColor: '#545458A6',
    top: hp('2%'),
    right: wp('58%'),
  },
  lineelement3: {
    width: wp('80%'),
    height: hp('0.1%'),
    borderWidth: 0.6,
    borderColor: '#545458A6',
    top: hp('2%'),
    right: wp('64%'),
  },
  heeading: {
    color: 'white',
    fontSize: hp('2%'),
    fontWeight: '600',
    marginTop: hp('2%'),
  },
  linecontainer: {
    width: wp('90%'),
    height: hp('27%'),
    borderWidth: 1,
    borderColor: '#545458A6',
    borderRadius: 12,
    marginTop: hp('2%'),
  },
  linecontainer1: {
    width: wp('90%'),
    height: hp('5.5%'),
    borderWidth: 1,
    justifyContent: 'space-between',
    borderColor: '#545458A6',
    borderRadius: 12,
    marginBottom: hp('2%'),
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    right: wp('7%'),
  },
  TempStationViewStyles: {
    width: wp('92%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp('2%'),
  },
  leftTextStyle: {
    color: '#EBEBF599',
    fontSize: 14,
    fontWeight: '400',
  },
  rightTextStyle: {
    color: '#fff',
    marginLeft: wp('2%'),
    fontSize: 14,
    fontWeight: '400',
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
  rigthFiledLeftView: {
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
  Image1: {
    width: wp('9%'),
    height: hp('4%'),
    marginLeft: wp('2%'),
    resizeMode: 'contain',
  },
  contentContainer: {
    marginTop: hp('2%'),
  },
  subheading: {
    color: 'white',
    fontSize: hp('2%'),
    fontWeight: '600',
    marginTop: hp('2%'),
    // bottom: hp('20%'),
    // right: wp('27%'),
  },
  subbheading: {
    color: 'white',
    fontSize: hp('2.2%'),
    fontWeight: '400',
    marginLeft: hp('3%'),
  },
  arrowImage: {
    width: wp('10%'),
    height: hp('5%'),
    resizeMode: 'contain',
  },
  arrowText: {
    color: 'white',
    fontSize: hp('2%'),
    marginLeft: wp('2%'),
  },
  arrowText1: {
    color: 'white',
    fontSize: hp('2%'),
    marginTop: wp('4%'),
    fontWeight: '600',
    // bottom: hp('10%'),
  },
  heading: {
    color: 'white',
    fontSize: hp('3.75%'),
    fontWeight: '600',
    marginTop: hp('4%'),
  },
});

export default IrrigationSummaryScreen;
