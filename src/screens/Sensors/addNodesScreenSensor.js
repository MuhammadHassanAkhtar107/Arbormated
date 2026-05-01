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
import ButtonComponent from '../../components/buttonComponent';
import HeaderComponent2 from '../../components/HeaderComponent2';
const AddNodesScreen = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.Container}>
      <HeaderComponent2
        onBackPress={() => navigation.goBack()}
        HeaderText={'Add Node'}
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.contentContainer}>
          <Text style={styles.heading}>Node Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Station Name"
            placeholderTextColor="#fff"
          />
          <Text style={styles.subHeading}>Serial Number</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Serial Number"
            placeholderTextColor="#fff"
          />
          <Text style={styles.subHeading}>Location Field / Station</Text>
          <Image
            source={require('../../../assets/basemap-icon.png')}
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
                style={[styles.input, {width: wp('45%')}]}
                placeholder="Enter Latitude"
                placeholderTextColor="#fff"
                keyboardType="numeric"
              />
            </View>
            <View style={[styles.rowContainer, {marginLeft: wp('1.5%')}]}>
              <Text style={[styles.subHeading]}>Longitude</Text>
              <TextInput
                style={[styles.input, {width: wp('45%')}]}
                placeholder="Enter Longitude"
                placeholderTextColor="#fff"
                keyboardType="numeric"
              />
            </View>
          </View>
        </View>
        <ButtonComponent
          width={wp('94%')}
          paddingVertical={wp('3%')}
          justifyContent={'center'}
          color={'#fff'}
          Buttontitle={'Auto-fill Current Coordinate (GPS)'}
          borderColor={'rgba(235, 235, 245, 0.3)'}
          borderWidth={1}
          borderRadius={hp('1%')}
          fontSize={hp('2.15%')}
          icon={require('../../../assets/location.png')}
          flexDirection={'row'}
        />
        <Text style={styles.connectednodetext}>Node Type</Text>
        <TouchableOpacity style={styles.connectednodeView}>
          <Text style={{fontSize: hp('2%'), color: '#fff'}}>
            LoRaWAN 915 MHz
          </Text>
          <Image
            source={require('../../../assets/DownIcon.png')}
            style={{width: wp('3%'), height: hp('3%'), resizeMode: 'contain'}}
          />
        </TouchableOpacity>
        <Text style={styles.connectednodetext}>Sensor Type</Text>
        <TouchableOpacity style={styles.connectednodeView}>
          <Text style={{fontSize: hp('2%'), color: '#fff'}}>
            Soil Moisture (%)
          </Text>
          <Image
            source={require('../../../assets/DownIcon.png')}
            style={{width: wp('3%'), height: hp('3%'), resizeMode: 'contain'}}
          />
        </TouchableOpacity>
        <Text style={styles.connectednodetext}>Associated Gateway</Text>
        <TouchableOpacity style={styles.connectednodeView}>
          <Text style={{fontSize: hp('2%'), color: '#fff'}}>GW-002</Text>
          <Image
            source={require('../../../assets/DownIcon.png')}
            style={{width: wp('3%'), height: hp('3%'), resizeMode: 'contain'}}
          />
        </TouchableOpacity>
        <Text style={styles.connectednodetext}>Power Source</Text>
        <TouchableOpacity style={styles.connectednodeView}>
          <Text style={{fontSize: hp('2%'), color: '#fff'}}>Wired</Text>
          <Image
            source={require('../../../assets/DownIcon.png')}
            style={{width: wp('3%'), height: hp('3%'), resizeMode: 'contain'}}
          />
        </TouchableOpacity>
        <Text style={styles.connectednodetext}>Data Transmission Interval</Text>
        <TouchableOpacity style={styles.connectednodeView}>
          <Text style={{fontSize: hp('2%'), color: '#fff'}}>5 minutes</Text>
          <Image
            source={require('../../../assets/DownIcon.png')}
            style={{width: wp('3%'), height: hp('3%'), resizeMode: 'contain'}}
          />
        </TouchableOpacity>
        <View style={styles.btnstyles}>
          <ButtonComponent
            width={wp('44%')}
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
            width={wp('44%')}
            padding={wp('3%')}
            color={'#000'}
            Buttontitle={'Add Node'}
            backgroundColor={'#2DB56A'}
            borderRadius={hp('1%')}
            textAlign={'center'}
            fontSize={hp('2%')}
          />
        </View>
        <View style={{height: hp('5%')}} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  Container: {
    width: wp('100%'),
    heighth: '100%',
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
    // paddingTop: hp('8%'),
  },
  contentContainer: {
    marginTop: hp('2%'),
    width: wp('94%'),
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
  },
  input: {
    width: wp('94%'),
    height: hp('5.5%'),
    backgroundColor: '#7676803D',
    borderRadius: 10,
    paddingHorizontal: wp('4%'),
    fontSize: hp('2%'),
    color: 'white',
    marginBottom: hp('2%'),
  },
  stationImage: {
    width: wp('97%'),
    height: hp('12%'),
    borderRadius: 20,
    // resizeMode: 'contain',
    marginLeft: -wp('1.5%'),
  },
  rowContainer: {
    marginTop: hp('2%'),
    width: wp('47%'),
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#000',
    borderRadius: 10,
    borderColor: '#EBEBF54D',
    borderWidth: 1,
    padding: wp('4%'),
    width: wp('94%'),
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
    width: wp('94%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#7676803D',
    padding: '3%',
    borderRadius: 7,
    marginTop: hp('1%'),
  },
  connectednodetext: {
    fontSize: hp('2%'),
    color: '#fff',
    marginTop: hp('2%'),
  },
  btnstyles: {
    width: wp('94%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp('2%'),
  },
});
export default AddNodesScreen;
