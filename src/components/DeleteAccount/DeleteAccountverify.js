import React, {useState} from 'react';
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
import HeaderComponent2 from '../elements/HeaderComponent2';
import ButtonComponent from '../elements/buttonComponent';

function DeleteAccountVerifyScreen() {
  const navigation = useNavigation();
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <>
      <HeaderComponent2
        HeaderText={'Delete Account'}
        lineBottom={false}
        onBackPress={() => navigation.goBack()}
      />
      <View style={styles.container}>
        <Text style={styles.heading}>Verify your identity</Text>
        <Text style={styles.description}>
          To proceed with account deletion, please verify your identity by
          entering your password. This step ensures that only the rightful
          account owner can perform this action.
        </Text>
        <Text style={styles.inputLabel}>password</Text>
        <View style={styles.inputContainer}>
          <Image
            source={require('../../../assets/passwordstar.png')}
            style={styles.flagIcon}
          />
          <TextInput
            style={styles.inputField}
            placeholder="Enter Password"
            placeholderTextColor="grey"
            secureTextEntry={!passwordVisible}
          />
          <TouchableOpacity
            onPress={() => setPasswordVisible(!passwordVisible)}>
            <Image
              source={
                passwordVisible
                  ? require('../../../assets/eye-icon-true.png')
                  : require('../../../assets/eye-icon.png')
              }
              style={styles.eyeIcon}
            />
          </TouchableOpacity>
        </View>
        <ButtonComponent
          width={wp('91%')}
          borderRadius={wp('2%')}
          Buttontitle={'Continue'}
          color={'#000'}
          padding={13}
          backgroundColor={'#fff'}
          textAlign={'center'}
          marginTop={hp('2%')}
          fontSize={wp('4.3%')}
          fontWeight={'600'}
          onPress={() => navigation.navigate('deleteverificationmethodscreen')}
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
    paddingTop: hp('3%'),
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
    marginTop: hp('3.5%'),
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
    fontSize: hp('4.3%'),
    fontWeight: 'bold',
  },
  arrowImage: {
    width: wp('10%'),
    height: hp('5%'),
    resizeMode: 'contain',
  },
  description: {
    color: 'gray',
    fontSize: hp('2%'),
    marginTop: hp('2.5%'),
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#7676803D',
    borderRadius: 8,
    paddingHorizontal: wp('2%'),
    marginTop: hp('1.5%'),
    borderWidth: 1,
  },
  eyeIcon: {
    width: wp('6%'),
    height: hp('3%'),
    resizeMode: 'contain',
    marginLeft: wp('2%'),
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
    marginTop: hp('5%'),
    backgroundColor: '#fff',
    paddingVertical: hp('1.5%'),
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'black',
    fontSize: hp('2%'),
    fontWeight: 'bold',
  },
});

export default DeleteAccountVerifyScreen;
