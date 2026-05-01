import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useNavigation} from '@react-navigation/native';
import ButtonComponent from '../components/buttonComponent';
const AddNewWeatherStation = () => {
  const navigation = useNavigation();
  return (
    <ScrollView contentContainerStyle={{flexGrow: 1}}>
      <View style={styles.Container}>
        <TouchableOpacity
          style={styles.topLeftIcon}
          onPress={() => navigation.goBack()}>
          <Image
            source={require('../../assets/leftarrowwhite.png')}
            style={styles.arrowImage}
          />
          <Text style={styles.arrowText}>Add Weather Station</Text>
        </TouchableOpacity>
        <View style={styles.ViewLineStyle} />
        <View style={styles.contentContainer}>
          <Text style={styles.heading}>Weather Station Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Station Name"
            placeholderTextColor="grey"
          />
          <Text style={styles.subHeading}>Serial Number</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Serial Number"
            placeholderTextColor="grey"
          />
          <Text style={styles.subHeading}>Location Field / Station</Text>
          <Image
            source={require('../../assets/basemap-icon.png')}
            style={styles.stationImage}
          />
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              width: wp('92%'),
            }}>
            <View style={styles.rowContainer}>
              <Text style={styles.subHeading}>Latitude</Text>
              <TextInput
                style={[styles.input, {width: wp('43%')}]}
                placeholder="Enter Latitude"
                placeholderTextColor="grey"
                keyboardType="numeric"
              />
            </View>
            <View style={styles.rowContainer}>
              <Text style={[styles.subHeading]}>Longitude</Text>
              <TextInput
                style={[styles.input, {width: wp('43%')}]}
                placeholder="Enter Longitude"
                placeholderTextColor="grey"
                keyboardType="numeric"
              />
            </View>
          </View>
        </View>
        <ButtonComponent
          width={wp('90%')}
          paddingVertical={wp('4%')}
          justifyContent={'center'}
          color={'#fff'}
          Buttontitle={'Auto-fill Current Coordinate (GPS)'}
          borderColor={'rgba(235, 235, 245, 0.3)'}
          borderWidth={1}
          borderRadius={hp('1.6%')}
          textAlign={'center'}
          fontSize={hp('2%')}
          icon={require('../../assets/location.png')}
          flexDirection={'row'}
        />
        <View style={{width: wp('90%'), marginTop: hp('2%')}}>
          <Text style={styles.connectednodetext}>Connected Node</Text>
          <TouchableOpacity style={styles.connectednodeView}>
            <Text style={{fontSize: hp('2%'), color: '#fff'}}>ND-103</Text>
            <Image
              source={require('../../assets/DownIcon.png')}
              style={{width: wp('3%'), height: hp('3%'), resizeMode: 'contain'}}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.btnstyles}>
          <ButtonComponent
            width={wp('43%')}
            padding={wp('3%')}
            color={'#FF453A'}
            Buttontitle={'Cancel'}
            borderColor={'#FF453f'}
            borderWidth={1}
            borderRadius={hp('1.6%')}
            textAlign={'center'}
            fontSize={hp('2%')}
          />
          <ButtonComponent
            width={wp('43%')}
            padding={wp('3%')}
            color={'#000'}
            Buttontitle={'Add Station W.'}
            backgroundColor={'#2DB56A'}
            borderRadius={hp('1.6%')}
            textAlign={'center'}
            fontSize={hp('2%')}
          />
        </View>
        <View style={{height: hp('5%')}} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  Container: {
    width: wp('100%'),
    heighth: '100%',
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
    paddingTop: hp('8%'),
  },
  topLeftIcon: {
    width: wp('100%'),
    alignItems: 'center',
    flexDirection: 'row',
    marginLeft: wp('10%'),
  },
  arrowImage: {
    width: wp('4%'),
    height: hp('4%'),
  },
  arrowText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
    marginLeft: wp('3%'),
  },
  ViewLineStyle: {
    width: wp('100%'),
    height: hp('0.1'),
    backgroundColor: '#545458A6',
    marginTop: hp('2%'),
  },
  contentContainer: {
    marginTop: hp('2%'),
    width: wp('90%'),
  },
  heading: {
    color: '#fff',
    fontSize: hp('2%'),
    fontWeight: '600',
    marginBottom: hp('2%'),
  },
  subHeading: {
    color: 'white',
    fontSize: hp('2%'),
    fontWeight: '600',
    marginBottom: hp('1%'),
    textAlign: 'left',
  },
  input: {
    width: wp('90%'),
    height: hp('5.5%'),
    backgroundColor: '#7676803D',
    borderRadius: 10,
    paddingHorizontal: wp('4%'),
    fontSize: hp('2%'),
    color: 'white',
    marginBottom: hp('2%'),
  },
  stationImage: {
    width: wp('93%'),
    height: hp('12%'),
    borderRadius: 10,
    marginLeft: -wp('1.7%'),
    // resizeMode: 'contain',
  },
  rowContainer: {
    marginTop: hp('2%'),
    width: wp('45%'),
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#000',
    borderRadius: 10,
    borderColor: '#EBEBF54D',
    borderWidth: 1,
    padding: wp('4%'),
    width: wp('90%'),
    justifyContent: 'center',
    marginBottom: hp('1.5%'),
  },
  buttonImage: {
    width: wp('7%'),
    height: hp('3%'),
    marginRight: wp('2%'),
    resizeMode: 'contain',
  },
  buttonText: {
    color: 'white',
    alignContent: 'center',
    fontSize: hp('2%'),
    fontWeight: '600',
  },
  connectednodeView: {
    width: wp('90%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#7676803D',
    padding: '4%',
    borderRadius: 10,
    marginTop: hp('1.5%'),
  },
  connectednodetext: {
    fontSize: hp('2%'),
    color: '#fff',
  },
  btnstyles: {
    width: wp('90%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp('2%'),
  },
});
export default AddNewWeatherStation;
