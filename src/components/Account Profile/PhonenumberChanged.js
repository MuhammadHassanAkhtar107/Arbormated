import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp
} from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';

function PhoneNumberChangedScreen() {
    const navigation = useNavigation();
  
  return (
    <View style={styles.container}>
      {/* Centered Image */}
      <Image source={require('../../../assets/verified_user.png')} style={styles.centerImage} />
      
      {/* Heading and Description */}
      <Text style={styles.heading}>Phone number changed</Text>
      <Text style={styles.description}>Your phone number has been successful changed. Now you can use this phone number as 2FA 
      (Two-Factor Authentication) verification method.</Text>
      
      {/* Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={styles.greenButton} 
          onPress={() => navigation.navigate('personalinfonumscreen')}>
          <Text style={styles.buttonText}>Go to personal info</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.redButton} 
          onPress={() => navigation.goBack()}>
          <Text style={styles.buttonText1}>Set up your 2FA</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    paddingHorizontal: wp('4%'),
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: hp('26%'),
  },
  centerImage: {
    width: wp('40%'),
    height: hp('25%'),
    resizeMode: 'contain',
    marginBottom: hp('5%')
  },
  heading: {
    color: 'white',
    fontSize: hp('3%'),
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: hp('1%')
  },
  description: {
    color: 'gray',
    fontSize: hp('2%'),
    textAlign: 'center',
    paddingHorizontal: wp('5%'),
    marginBottom: hp('3%')
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center'
  },
  greenButton: {
    backgroundColor: '#2DB56A',
    paddingVertical: hp('1.5%'),
    borderRadius: 8,
    alignItems: 'center',
    width: wp('90%'),
    marginBottom: hp('2%')
  },
  redButton: {
    backgroundColor: '#000',
    paddingVertical: hp('1.5%'),
    borderRadius: 8,
    borderColor: '#fff',
    borderWidth: 0.5,
    alignItems: 'center',
    width: wp('90%')
  },
  buttonText: {
    color: '#000',
    fontSize: hp('2%'),
    fontWeight: 'bold'
  },
  buttonText1: {
    color: '#fff',
    fontSize: hp('2%'),
    fontWeight: '600'
  }
});

export default PhoneNumberChangedScreen;
