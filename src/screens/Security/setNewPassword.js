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
import HeaderComponent2 from '../../components/elements/HeaderComponent2';

function SecSetNewPasswordScreen() {
  const navigation = useNavigation();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [passwordVisible2, setPasswordVisible2] = useState(false);
  const [passwordVisible3, setPasswordVisible3] = useState(false);

  return (
    <>
      <HeaderComponent2
        HeaderText={'New Password'}
        onBackPress={() => navigation.goBack()}
        lineBottom={false}
      />
      <View style={styles.container}>
        <Text style={styles.heading}>Set a new password</Text>
        <Text style={styles.description}>
          Your identity has been verified. Now, set a new password for your
          account.
        </Text>
        <Text style={styles.inputLabel}>Current password</Text>
        <View style={styles.inputContainer}>
          <Image
            source={require('../../../assets/passwordstar.png')}
            style={styles.flagIcon}
          />
          <TextInput
            style={styles.inputField}
            placeholder="Enter Current Password"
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
        <Text style={styles.inputLabel}>New password</Text>
        <View style={styles.inputContainer}>
          <Image
            source={require('../../../assets/passwordstar.png')}
            style={styles.flagIcon}
          />
          <TextInput
            style={styles.inputField}
            placeholder="Enter New Password"
            placeholderTextColor="grey"
            secureTextEntry={!passwordVisible2}
          />
          <TouchableOpacity
            onPress={() => setPasswordVisible2(!passwordVisible2)}>
            <Image
              source={
                passwordVisible2
                  ? require('../../../assets/eye-icon-true.png')
                  : require('../../../assets/eye-icon.png')
              }
              style={styles.eyeIcon}
            />
          </TouchableOpacity>
        </View>
        <Text style={styles.inputLabel}>Confirm new password</Text>
        <View style={styles.inputContainer}>
          <Image
            source={require('../../../assets/passwordstar.png')}
            style={styles.flagIcon}
          />
          <TextInput
            style={styles.inputField}
            placeholder="Confirm New Password"
            placeholderTextColor="grey"
            secureTextEntry={!passwordVisible3}
          />
          <TouchableOpacity
            onPress={() => setPasswordVisible3(!passwordVisible3)}>
            <Image
              source={
                passwordVisible3
                  ? require('../../../assets/eye-icon-true.png')
                  : require('../../../assets/eye-icon.png')
              }
              style={styles.eyeIcon}
            />
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={styles.submitButton}
          onPress={() => navigation.navigate('secpasswordupdatedscreen')}>
          <Text style={styles.buttonText}>Reset password</Text>
        </TouchableOpacity>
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
  inputLabel: {
    color: 'white',
    fontSize: hp('1.7%'),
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
    fontSize: wp('8%'),
    fontWeight: 'bold',
  },
  arrowImage: {
    width: wp('10%'),
    height: hp('5%'),
    resizeMode: 'contain',
  },
  description: {
    color: 'gray',
    fontSize: wp('4%'),
    marginTop: hp('1%'),
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#7676803D',
    borderRadius: 8,
    paddingHorizontal: wp('3%'),
    marginTop: hp('1.5%'),
    borderWidth: 1,
  },
  eyeIcon: {
    width: wp('5.5%'),
    height: hp('3%'),
    resizeMode: 'contain',
    marginLeft: wp('2%'),
  },
  flagIcon: {
    width: wp('7%'),
    height: hp('3%'),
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
    paddingVertical: hp('1%'),
  },
  submitButton: {
    marginTop: hp('5%'),
    backgroundColor: '#2DB56A',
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

export default SecSetNewPasswordScreen;
