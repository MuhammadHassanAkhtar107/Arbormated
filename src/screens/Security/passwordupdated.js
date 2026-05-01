import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useNavigation} from '@react-navigation/native';

function SecPasswordUpdatedScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Image
        source={require('../../../assets/verified_user.png')}
        style={styles.centerImage}
      />
      <Text style={styles.heading}>Password updated</Text>
      <Text style={styles.description}>
        Your password has been successfully reset. Your account automatically
        logout from all devices.
      </Text>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.greenButton}
          onPress={() => navigation.navigate('loginscreen')}>
          <Text style={styles.buttonText}>Go to Login</Text>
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
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerImage: {
    width: wp('40%'),
    height: hp('15%'),
    resizeMode: 'contain',
    marginBottom: hp('3%'),
  },
  heading: {
    color: 'white',
    fontSize: hp('3.7%'),
    fontWeight: '600',
    textAlign: 'center',
  },
  description: {
    color: 'gray',
    fontSize: hp('1.9%'),
    textAlign: 'center',
    marginBottom: hp('3%'),
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
  greenButton: {
    backgroundColor: '#2DB56A',
    paddingVertical: hp('1.5%'),
    borderRadius: 8,
    alignItems: 'center',
    width: wp('90%'),
    marginBottom: hp('2%'),
  },
  buttonText: {
    color: '#000',
    fontSize: hp('2%'),
    fontWeight: 'bold',
  },
});

export default SecPasswordUpdatedScreen;
