import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useNavigation} from '@react-navigation/native';
import HeaderComponent2 from '../elements/HeaderComponent2';
import ButtonComponent from '../elements/buttonComponent';

function DeleteVerificationMethodScreen() {
  const navigation = useNavigation();

  return (
    <>
      <HeaderComponent2
        HeaderText={'Verification Method'}
        lineBottom={false}
        onBackPress={() => navigation.goBack()}
      />
      <View style={styles.container}>
        <Text style={styles.heading}>Choose verification method</Text>
        <Text style={styles.description}>
          For security reasons, please verify your identity before deleting your
          account. Choose how you'd like to receive a verification code
        </Text>
        <ButtonComponent
          width={wp('91%')}
          borderRadius={wp('2%')}
          Buttontitle={'Send code to email'}
          color={'#000'}
          padding={13}
          backgroundColor={'#fff'}
          textAlign={'center'}
          marginTop={hp('2%')}
          fontSize={wp('4.3%')}
          fontWeight={'600'}
          onPress={() => navigation.navigate('deleteverifycodescreen')}
          icon={require('../../../assets/mail-new.png')}
          flexDirection={'row'}
          justifyContent={'center'}
        />
        <ButtonComponent
          width={wp('91%')}
          borderRadius={wp('2%')}
          Buttontitle={'Send code to phone number'}
          color={'#000'}
          padding={13}
          backgroundColor={'#EBEBF599'}
          textAlign={'center'}
          marginTop={hp('2%')}
          fontSize={wp('4.3%')}
          fontWeight={'600'}
          icon={require('../../../assets/message-msg.png')}
          flexDirection={'row'}
          justifyContent={'center'}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    paddingHorizontal: wp('4%'),
    paddingTop: hp('4%'),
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
    fontSize: hp('3.7%'),
    fontWeight: '600',
  },
  description: {
    color: 'gray',
    fontSize: hp('2%'),
    marginTop: hp('2.5%'),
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

export default DeleteVerificationMethodScreen;
