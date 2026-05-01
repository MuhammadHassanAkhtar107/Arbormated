import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useNavigation} from '@react-navigation/native';
import HeaderComponent2 from '../../components/elements/HeaderComponent2';
import ButtonComponent from '../../components/elements/buttonComponent';

function SecDisabledTwoFAScreen() {
  const navigation = useNavigation();

  return (
    <>
      <HeaderComponent2
        HeaderText={'Disabled 2FA'}
        onBackPress={() => navigation.goBack()}
        lineBottom={false}
      />
      <View style={styles.container}>
        <Text style={styles.heading}>Disabled Two-Factor Authentication</Text>
        <Text style={styles.description}>
          For security reasons, we require a verification code to disable 2FA.
          Select verification method, and we'll send you a verification code.
        </Text>
        <ButtonComponent
          width={wp('92%')}
          icon={require('../../../assets/mail-new.png')}
          backgroundColor={'#fff'}
          borderRadius={wp('2%')}
          alignItems={'center'}
          alignSelf={'center'}
          justifyContent={'center'}
          color={'#000'}
          marginTop={hp('2%')}
          fontSize={hp('2%')}
          Buttontitle={'Send code to email'}
          flexDirection={'row'}
          paddingVertical={hp('1.4%')}
          paddingHorizontal={wp('3%')}
          onPress={() => navigation.navigate('verifytwofascreen')}
        />
        <ButtonComponent
          width={wp('92%')}
          icon={require('../../../assets/message-msg.png')}
          backgroundColor={'#EBEBF599'}
          borderRadius={wp('2%')}
          alignItems={'center'}
          alignSelf={'center'}
          justifyContent={'center'}
          color={'#000'}
          marginTop={hp('2%')}
          fontSize={hp('2%')}
          Buttontitle={'Send code to phone number'}
          flexDirection={'row'}
          paddingVertical={hp('1.4%')}
          paddingHorizontal={wp('3%')}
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
  heading: {
    color: 'white',
    fontSize: hp('3.8%'),
    fontWeight: '600',
  },
  description: {
    color: 'gray',
    fontSize: hp('1.9%'),
    marginTop: hp('1%'),
  },
});

export default SecDisabledTwoFAScreen;
