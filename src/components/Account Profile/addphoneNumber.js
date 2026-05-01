import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useNavigation} from '@react-navigation/native';
import HeaderComponent from '../elements/headerComponent';
import arroeIcon from '../../../assets/leftarrowwhite.png';

function AddPhoneNumberScreen() {
  const navigation = useNavigation();

  return (
    <>
      <View style={styles.container}>
        <HeaderComponent
          arrowIcon={arroeIcon}
          title={'Add phone number'}
          onPressGoback={() => navigation.goBack()}
        />
        <View style={{paddingHorizontal: wp('5%')}}>
          <Text style={styles.heading}>Add new phone number</Text>
          <Text style={styles.description}>
            Enter your new phone number, and we’ll send you a verification code.
          </Text>

          <Text style={styles.inputLabel}>Phone Number</Text>

          <View style={styles.inputContainer}>
            <Image
              source={require('../../../assets/american-flag.png')}
              style={styles.flagIcon}
            />
            <Text style={styles.countryCode}>+1</Text>
            <Image
              source={require('../../../assets/keyboard_arrow_down.png')}
              style={styles.dropdownIcon}
            />
            <TextInput
              style={styles.inputField}
              placeholder="Enter phone number"
              placeholderTextColor="grey"
              keyboardType="phone-pad"
            />
          </View>

          <TouchableOpacity
            style={styles.submitButton}
            onPress={() => navigation.navigate('accverifycodescreen')}>
            <Text style={styles.buttonText}>Send Code</Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  topLeftIcon: {
    position: 'absolute',
    marginTop: hp('5%'),
    marginLeft: wp('4%'),
  },
  inputLabel: {
    color: 'white',
    fontSize: hp('2%'),
    fontWeight: '600',
    marginTop: hp('4%'),
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: wp('90%'),
  },
  arrowText: {
    color: '#fff',
    fontSize: hp('2%'),
    marginLeft: wp('2%'),
    fontWeight: '600',
  },
  heading: {
    color: 'white',
    fontSize: hp('3.3%'),
    fontWeight: '500',
    marginTop: hp('6%'),
  },
  arrowImage: {
    width: wp('10%'),
    height: hp('5%'),
    resizeMode: 'contain',
  },
  description: {
    color: 'gray',
    fontSize: hp('2%'),
    marginTop: hp('1%'),
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#7676803D',
    borderRadius: 8,
    paddingHorizontal: wp('2%'),
    marginTop: hp('1%'),
    borderWidth: 1,
  },
  flagIcon: {
    width: wp('8%'),
    height: hp('4%'),
    resizeMode: 'contain',
    marginRight: wp('2%'),
  },
  countryCode: {
    color: 'white',
    fontSize: hp('2%'),
    fontWeight: '600',
    marginRight: wp('2%'),
  },
  dropdownIcon: {
    width: wp('5%'),
    height: hp('3%'),
    resizeMode: 'contain',
    marginLeft: wp('1%'),
    marginRight: wp('2%'),
  },
  inputField: {
    flex: 1,
    color: 'white',
    fontSize: hp('2%'),
    paddingVertical: hp('1.5%'),
  },
  submitButton: {
    marginTop: hp('3%'),
    backgroundColor: 'white',
    paddingVertical: hp('1.7%'),
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'black',
    fontSize: hp('2.4%'),
    fontWeight: 'bold',
  },
});

export default AddPhoneNumberScreen;
