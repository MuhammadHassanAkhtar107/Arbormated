import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useNavigation} from '@react-navigation/native';
import ButtonComponent from '../elements/buttonComponent';

function AccountDeletionSuccessScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Image
        source={require('../../../assets/account-green-del.png')}
        style={styles.centerImage}
      />

      <Text style={styles.heading}>Account deletion success</Text>
      <Text style={styles.description}>
        Your account has been successfully deleted. We’re sorry to see you go!
        If you ever wish to return, you’ll need to create a new account
      </Text>

      <View style={styles.buttonContainer}>
        <ButtonComponent
          width={wp('91%')}
          borderRadius={wp('2%')}
          Buttontitle={'Create a new account'}
          color={'#000'}
          padding={13}
          backgroundColor={'rgba(45, 181, 106, 1)'}
          textAlign={'center'}
          marginTop={hp('2%')}
          fontSize={wp('4.3%')}
          fontWeight={'600'}
          justifyContent={'center'}
        />
        <ButtonComponent
          width={wp('91%')}
          borderRadius={wp('2%')}
          Buttontitle={'Exit the app'}
          color={'#fff'}
          borderWidth={1}
          borderColor={'rgba(235, 235, 245, 0.3)'}
          padding={13}
          backgroundColor={'#000'}
          textAlign={'center'}
          marginTop={hp('2%')}
          fontSize={wp('4.3%')}
          fontWeight={'600'}
          justifyContent={'center'}
          onPress={() => navigation.goBack()}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    paddingHorizontal: wp('2%'),
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: hp('26%'),
  },
  centerImage: {
    width: wp('25%'),
    height: hp('20%'),
    resizeMode: 'contain',
  },
  heading: {
    color: 'white',
    fontSize: hp('4%'),
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: hp('1%'),
    paddingHorizontal: wp('1%'),
  },
  description: {
    color: 'gray',
    fontSize: hp('2%'),
    textAlign: 'center',
    paddingHorizontal: wp('1%'),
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
  redButton: {
    backgroundColor: '#000',
    paddingVertical: hp('1.5%'),
    borderRadius: 8,
    borderColor: '#EBEBF54D',
    borderWidth: 0.5,
    alignItems: 'center',
    width: wp('90%'),
  },
  buttonText: {
    color: '#000',
    fontSize: hp('2%'),
    fontWeight: 'bold',
  },
  buttonText1: {
    color: '#fff',
    fontSize: hp('2%'),
    fontWeight: '600',
  },
});

export default AccountDeletionSuccessScreen;
