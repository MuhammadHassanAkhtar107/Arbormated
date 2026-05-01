import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableWithoutFeedback,
  TouchableOpacity,
} from 'react-native';
import CustomSpinner from '../components/elements/preloader';
import ButtonComponent from '../components/elements/buttonComponent';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import NetInfo from '@react-native-community/netinfo';
import Orientation from 'react-native-orientation-locker';
import MyCheckBox from '../components/elements/checkBoxComponent';
import SimpleTextInput from '../components/elements/textInputComponent';
import passwordInputIcon from '../../assets/passwordstar.png';
import emailInputIcon from '../../assets/emailwhite.png';
import logo from '../../assets/logo-update.png';
import API_CODES from '../constants/apiStatusCodes';
import {updateUser} from '../redux/slice/userSlice';
import UserService from '../server/userServices';
import {useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import NavigationBar from 'react-native-system-navigation-bar';
import CustomAlertThreed from '../components/elements/curtomAlert3dView';

function LoginScreen() {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [showAlertInput, setShowAlertInput] = useState(false);
  const [showAlertValidEmail, setShowAlertValidEmail] = useState(false);
  const [showAlertInternet, setShowAlertInternet] = useState(false);
  const [isEyeicon, setisEyeicon] = useState(true);
  const [Checkbox, setCheckbox] = useState(false);
  const [isConnected, setIsConnected] = useState(true);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  useEffect(() => {
    NavigationBar.setNavigationColor('rgba(0,0,0,0)', true);

    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected);
      setShowAlertInternet(!state.isConnected);
      Orientation.lockToPortrait();
    });
    return () => {
      unsubscribe();
      Orientation.unlockAllOrientations();
    };
  }, []);

  const validateEmail = email => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleLogin = async () => {
    if (!email || !password) {
      setShowAlertInput(true);
      return;
    }
    if (!validateEmail(email)) {
      setShowAlertValidEmail(true);
      return;
    }
    setLoading(true);
    const response = await UserService.loginUser(email, password);

    if (response.status === API_CODES.API_STATUS_CODES.SUCCESS) {
      const userProfile = await UserService.getProfile();

      dispatch(updateUser(userProfile));
      setLoading(false);
      if (userProfile.role === 2) {
        navigation.navigate('map');
      }
    } else {
      setShowAlert(true);
    }
    if (response.status === 202) {
      navigation.navigate('otplogInscreen', {email});
    } else {
      setLoading(false);
    }
  };

  const handleCheckBox = () => {
    const newCheckboxValue = !Checkbox;
    setCheckbox(newCheckboxValue);
    newCheckboxValue
      ? AsyncStorage.multiSet([
          ['email', email],
          ['password', password],
          ['checkbox', JSON.stringify(newCheckboxValue)],
        ])
      : AsyncStorage.multiRemove(['email', 'password', 'checkbox']);
  };

  return (
    <TouchableWithoutFeedback>
      <View style={styles.container}>
        <View style={styles.containerMain}>
          <Image style={styles.logo} source={logo} />
          <Text style={styles.LoginText}>Login</Text>
          <Text style={styles.label}>Email address</Text>
          <SimpleTextInput
            placeholder="Email"
            placeholderTextColor="#fff"
            color="#fff"
            onChangeText={setEmail}
            value={email}
            height={hp('6%')}
            icon={emailInputIcon}
            borderColor={emailFocused ? '#2DB56A' : 'transparent'}
            borderRadius={8}
            fontSize={hp('2%')}
            backgroundColor={'#7676803D'}
            onFocus={() => setEmailFocused(true)}
            onBlur={() => setEmailFocused(false)}
          />
          <Text style={styles.label}>Password</Text>
          <SimpleTextInput
            secureTextEntry={isEyeicon}
            placeholder="Password"
            placeholderTextColor="#fff"
            color="#fff"
            onChangeText={setPassword}
            value={password}
            height={hp('6%')}
            icon={passwordInputIcon}
            borderColor={passwordFocused ? '#2DB56A' : 'transparent'}
            borderRadius={8}
            fontSize={hp('2%')}
            eyeIcon={true}
            handlEyeIcon={() => setisEyeicon(!isEyeicon)}
            backgroundColor={'#7676803D'}
            onFocus={() => setPasswordFocused(true)}
            onBlur={() => setPasswordFocused(false)}
          />
          <View style={styles.rowContainer}>
            <View style={styles.containerRememberMe}>
              <MyCheckBox isChecked={Checkbox} onClick={handleCheckBox} />
              <Text style={styles.textRememberMe}>Remember Me</Text>
            </View>
            <Text
              style={styles.forgetPassword}
              onPress={() => navigation.navigate('ForgotPasswordScreen')}>
              Forgot Password?
            </Text>
          </View>
          <ButtonComponent
            backgroundColor="#2DB56A"
            Buttontitle={'Login'}
            fontSize={hp('2.15%')}
            width={wp('89%')}
            height={hp('6%')}
            justifyContent={'center'}
            textAlign={'center'}
            textStyle={{textDecorationLine: 'none'}}
            onPress={handleLogin}
            borderRadius={8}
            color={'#000'}
            marginTop={hp('4%')}
          />
          <View style={styles.OrRegistrationLines}>
            <View style={styles.LineViewStyle} />
            <Text style={styles.OrRegistrationText}>Or login with</Text>
            <View style={styles.LineViewStyle} />
          </View>
          <ButtonComponent
            padding={'3.5%'}
            width={wp('90%')}
            borderRadius={8}
            Buttontitle={'Continue with Google'}
            color={'white'}
            justifyContent={'center'}
            textAlign={'center'}
            borderColor={'#EBEBF54D'}
            borderWidth={1}
            marginTop={'6%'}
            textStyle={{textDecorationLine: 'none'}}
            fontWeight={'800'}
            icon={require('../../assets/Googlelogo.png')}
            flexDirection={'row'}
          />
          <ButtonComponent
            padding={'3.5%'}
            width={wp('90%')}
            borderRadius={8}
            Buttontitle={'Continue with Apple'}
            color={'white'}
            justifyContent={'center'}
            textAlign={'center'}
            borderColor={'#EBEBF54D'}
            borderWidth={1}
            marginTop={'6%'}
            textStyle={{textDecorationLine: 'none'}}
            fontWeight={'800'}
            icon={require('../../assets/AppleLogo.png')}
            flexDirection={'row'}
          />
          <View style={styles.LastTextViewStyle}>
            <Text style={styles.lasttextStyle}>
              Don't have an account?
              <TouchableOpacity
                onPress={() => navigation.navigate('registrationcomponent')}>
                <Text style={styles.termConditionText}>Sign up</Text>
              </TouchableOpacity>
            </Text>
          </View>
        </View>

        <CustomSpinner loading={loading} />
        <CustomAlertThreed
          visible={showAlert}
          title="Alert!"
          message="Please enter valid Email or Password."
          onClose={() => setShowAlert(false)}
        />
        <CustomAlertThreed
          visible={showAlertInput}
          title="Alert!"
          message="Please enter Email or Password."
          onClose={() => setShowAlertInput(false)}
        />
        <CustomAlertThreed
          visible={showAlertValidEmail}
          title="Alert!"
          message="Please Enter valid Email"
          onClose={() => setShowAlertValidEmail(false)}
        />
        <CustomAlertThreed
          visible={showAlertInternet}
          title="Alert!"
          message="No internet connection"
          onClose={() => setShowAlertInternet(false)}
        />
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#000',
  },
  containerMain: {
    padding: 20,
    backgroundColor: '#000',
    borderRadius: 10,
  },
  LoginText: {
    fontSize: 28,
    fontWeight: '600',
    color: 'white',
    marginTop: hp('4%'),
    marginBottom: hp('2%'),
  },
  label: {
    fontSize: wp('4.2%'),
    color: '#fff',
    fontWeight: '500',
    marginBottom: hp('1.5%'),
    marginTop: hp('2%'),
  },
  textRememberMe: {
    fontSize: hp('2%'),
    color: '#fff',
    fontWeight: '600',
    marginLeft: wp('1%'),
  },
  logo: {
    width: wp('67%'),
    height: hp('4%'),
    resizeMode: 'contain',
    alignSelf: 'center',
    // top: -hp('10%'),
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // alignItems: 'center',
    width: '100%',
    marginTop: hp('2%'),
  },
  containerRememberMe: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    fontSize: hp('1.9%'),
    // marginLeft: -wp('3.5%'),
  },
  forgetPassword: {
    fontSize: hp('1.9%'),
    color: '#2DB56A',
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  OrRegistrationLines: {
    width: wp('90%'),
    flexDirection: 'row',
    marginTop: hp('5%'),
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  LineViewStyle: {
    width: wp('28%'),
    height: hp('0.3%'),
    backgroundColor: '#545458A6',
    borderRadius: 5,
  },
  OrRegistrationText: {
    fontSize: wp('4%'),
    color: 'white',
    fontWeight: '600',
  },
  LastTextViewStyle: {
    width: wp('85%'),
    alignItems: 'center',
  },
  lasttextStyle: {
    fontSize: hp('1.9%'),
    color: '#EBEBF599',
    textAlign: 'center',
    marginTop: hp('4%'),
  },
  termConditionText: {
    fontSize: hp('1.9%'),
    color: '#2DB56A',
    textDecorationLine: 'underline',
    alignItems: 'center',
    alignSelf: 'center',
    alignContent: 'center',
  },
});

export default LoginScreen;
