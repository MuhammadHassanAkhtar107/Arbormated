import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useNavigation} from '@react-navigation/native';
import HeaderComponent from '../../components/elements/headerComponent';
import arroeIcon from '../../../assets/leftarrowwhite.png';

function SecChangePasswordScreen() {
  const navigation = useNavigation();

  return (
    <>
      <View style={styles.container}>
        <HeaderComponent
          arrowIcon={arroeIcon}
          title="Change Password"
          onPressGoback={() => navigation.goBack()}
        />
        <View style={{paddingHorizontal: wp('5%'), marginTop: hp('4%'),}}>
          <Text style={styles.heading}>Change your password</Text>
          <Text style={styles.description}>
            Select verification method, and we’ll send you a verification code
            to change your password.
          </Text>

          <TouchableOpacity
            style={styles.submitButton}
            onPress={() => navigation.navigate('verifyidentityscreen')}>
            <View style={styles.buttonRow}>
              <Image
                source={require('../../../assets/mail-new.png')}
                style={styles.buttonImage}
              />
              <Text style={styles.buttonText}>Send code to email</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.newWhiteButton}>
            <View style={styles.buttonRow}>
              <Image
                source={require('../../../assets/message-msg.png')}
                style={styles.buttonImage}
              />
              <Text style={styles.newButtonText}>
                Send code to phone number
              </Text>
            </View>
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
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  arrowImage: {
    width: wp('6%'),
    height: hp('3%'),
    resizeMode: 'contain',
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
  },
  description: {
    color: 'gray',
    fontSize: hp('2%'),
    marginTop: hp('1%'),
  },
  submitButton: {
    backgroundColor: 'white',
    paddingVertical: hp('1.5%'),
    borderRadius: 8,
    marginTop: hp('3%'),
    alignItems: 'center',
  },
  newWhiteButton: {
    backgroundColor: '#EBEBF599',
    paddingVertical: hp('1.5%'),
    borderRadius: 8,
    marginTop: hp('2%'),
    alignItems: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonImage: {
    width: wp('5%'),
    height: hp('3%'),
    marginRight: wp('2%'),
    resizeMode: 'contain',
  },
  buttonText: {
    color: 'black',
    fontSize: hp('2%'),
    fontWeight: 'bold',
  },
  newButtonText: {
    color: 'black',
    fontSize: hp('2%'),
    fontWeight: 'bold',
  },
});

export default SecChangePasswordScreen;
