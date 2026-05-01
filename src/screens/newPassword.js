import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Keyboard,
  TouchableWithoutFeedback,
  Animated,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useNavigation} from '@react-navigation/native';
import SimpleTextInput from '../components/elements/textInputComponent';
import CustomAlert from '../components/elements/customAlertComponent';
import ButtonComponent from '../components/elements/buttonComponent';
import passwordInputIcon from '../../assets/passwordstar.png';
import SpinnerComponent from '../components/elements/spinnerComponent';
import UserService from '../server/userServices';

function NewPassword({route}) {
  const navigation = useNavigation();
  const {email, otp} = route.params;
  const [password, setPassword] = useState('');
  const [passwordNew, setPasswordNew] = useState('');
  const [isPasswordEntered, setIsPasswordEntered] = useState(false);
  const [isPasswordEnteredNew, setIsPasswordEnteredNew] = useState(false);
  const [passwordMismatch, setPasswordMismatch] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [showAlertUpdatepassword, setShowAlertUpdatePassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const translateY = useRef(new Animated.Value(1000)).current;

  const presskeybord = () => {
    Keyboard.dismiss();
    Animated.timing(translateY, {
      toValue: 1000,
      duration: 600,
      useNativeDriver: true,
    }).start();
  };

  const handlePasswordChange = newPassword => {
    setPassword(newPassword);
    setIsPasswordEntered(!!newPassword);
  };

  const handlePasswordChangenew = newPassword => {
    setPasswordNew(newPassword);
    setIsPasswordEnteredNew(!!newPassword);
    setPasswordMismatch(password !== newPassword);
  };

  const handleContinuePress = async () => {
    if (isPasswordEntered && isPasswordEnteredNew) {
      setLoading(true);
      try {
        if (password !== passwordNew) {
          setShowAlert(true);
          setLoading(false);
          return;
        }
        const response = await UserService.updatePassword(email, otp, password);
        if (response.data.message === 'Password updated successfully') {
          navigation.navigate('loginscreen');
          setShowAlertUpdatePassword(true);
          setLoading(false);
        } else {
          setShowAlert(true);
        }
      } catch (error) {
        setShowAlert(true);
        setLoading(false);
      }
    } else {
      setShowAlert(true);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={presskeybord}>
      <View style={styles.container}>
        {/* Back arrow and text */}
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backContainer}>
          <Image
            style={styles.imagearrow}
            source={require('../../assets/leftarrowwhite.png')}
          />
          <Text style={styles.backText}>New password</Text>
        </TouchableOpacity>

        {/* Title and Description */}
        <Text style={styles.title}>Set a new password</Text>
        <Text style={styles.description}>
          Your identity has been verified. Now, set a new password for your
          account.
        </Text>
        <Text style={styles.label}>New Password</Text>
        <View style={styles.inputContainer}>
          <SimpleTextInput
            secureTextEntry={true}
            placeholder="Enter new password"
            placeholderTextColor="#808080"
            color="#fff"
            onChangeText={handlePasswordChange}
            height={hp('6%')}
            icon={passwordInputIcon}
            borderRadius={10}
            fontWeight="600"
            fontSize={hp('2.2%')}
            backgroundColor="#7676803D"
            eyeIcon={true}
          />
        </View>
        <Text style={styles.label1}>Confirm Password</Text>
        <View
          style={[
            styles.inputContainer1,
            passwordMismatch ? {borderColor: 'red', borderWidth: 1} : {},
          ]}>
          <SimpleTextInput
            secureTextEntry={true}
            placeholder="Re-enter new password"
            placeholderTextColor="#808080"
            color="#fff"
            onChangeText={handlePasswordChangenew}
            height={hp('6%')}
            icon={passwordInputIcon}
            borderRadius={10}
            fontWeight="600"
            fontSize={hp('2.2%')}
            backgroundColor="#7676803D"
            eyeIcon={true}
          />
        </View>

        <View style={styles.buttonContainer}>
          <ButtonComponent
            width={wp('90%')}
            height={hp('6%')}
            backgroundColor="#2DB56A"
            fontSize={hp('2.15%')}
            onPress={handleContinuePress}
            borderRadius={10}
            fontWeight={'600'}
            textStyle={{textDecorationLine: 'none'}}
            Buttontitle={'Reset Password'}
            color={'#000'}
            textAlign={'center'}
            justifyContent={'center'}
          />
        </View>

        {/* Remember Password and Login */}
        <View style={styles.bottomTextContainer}>
          <Text style={styles.rememberPasswordText}>Remember Password?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('loginscreen')}>
            <Text style={styles.loginText}> Login</Text>
          </TouchableOpacity>
        </View>

        <CustomAlert
          visible={showAlert}
          title="Enter Password"
          message="Please enter a password."
          onClose={() => setShowAlert(false)}
        />
        <CustomAlert
          visible={showAlertUpdatepassword}
          title="Update"
          message="Your Password is Successfully Updated."
          onClose={() => setShowAlertUpdatePassword(false)}
        />
        <SpinnerComponent loading={loading} />
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000', // Changed background color to black
    alignItems: 'center',
    justifyContent: 'center',
  },
  backContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    top: hp('5%'),
    left: wp('5%'),
  },
  imagearrow: {
    height: hp('3.25%'),
    width: hp('3.25%'),
    resizeMode: 'contain',
    top: hp('3%'),
  },
  backText: {
    color: '#fff',
    fontSize: hp('2.2%'),
    marginLeft: 5,
    fontWeight: '600',
    top: hp('3%'),
  },
  title: {
    color: '#fff',
    fontSize: hp('3%'),
    fontWeight: '700',
    marginTop: hp('10%'),
    top: -hp('19%'),
    left: -wp('15%'),
  },
  description: {
    color: '#aaa',
    fontSize: hp('2%'),
    marginHorizontal: wp('10%'),
    marginBottom: hp('5%'),
    top: -hp('17%'),
    left: -wp('5%'),
  },
  inputContainer: {
    width: '90%',
    top: -hp('16%'),
  },
  inputContainer1: {
    width: '90%',
    top: -hp('13.5%'),
  },
  label: {
    color: '#fff',
    fontSize: hp('2%'),
    fontWeight: '600',
    marginBottom: 5,
    top: -hp('17%'),
    left: -wp('30%'),
  },
  label1: {
    color: '#fff',
    fontSize: hp('2%'),
    fontWeight: '600',
    marginBottom: 5,
    top: -hp('14%'),
    left: wp('4%'),
    alignSelf: 'flex-start',
  },
  buttonContainer: {
    marginTop: hp('5%'),
    alignSelf: 'center',
    top: -hp('15%'),
  },
  bottomTextContainer: {
    flexDirection: 'row',
    marginTop: hp('4%'),
    top: hp('18s%'),
  },
  rememberPasswordText: {
    color: '#fff',
    fontSize: hp('2%'),
  },
  loginText: {
    color: '#32CD32', // Green color for login text
    fontSize: hp('2%'),
    textDecorationLine: 'underline',
  },
});

export default NewPassword;
