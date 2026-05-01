import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Keyboard,
  TouchableWithoutFeedback,
  Dimensions,
  Animated,
  Image,
} from 'react-native';
import useKeyboardHandling from '../util/keybordClick';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import SimpleTextInput from '../components/elements/textInputComponent';
import ButtonComponent from '../components/elements/buttonComponent';
import UserService from '../server/userServices';
import {useNavigation} from '@react-navigation/native';
import CustomAlert from '../components/elements/customAlertComponent';
import SpinnerComponent from '../components/elements/spinnerComponent';
import emailInputIcon from '../../assets/emailwhite.png';
import leftArrowIcon from '../../assets/leftarrowwhite.png';
import HeaderComponent2 from '../components/elements/HeaderComponent2';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

function ForgotPasswordScreen() {
  const navigation = useNavigation();
  const keyboardOpen = useKeyboardHandling();
  const [email, setEmail] = useState('');
  const [isValidEmail, setIsValidEmail] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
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

  useEffect(() => {
    validateEmail();
  }, [email]);

  const validateEmail = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setIsValidEmail(emailRegex.test(email));
  };

  const handleRecoverPassword = async () => {
    if (isValidEmail) {
      setLoading(true);
      try {
        const response = await UserService.getOtp(email);
        if (response.status === 200) {
          navigation.navigate('getcode', {email});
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
      <>
        <HeaderComponent2
          HeaderText={'Forgot Password'}
          lineBottom={false}
          onBackPress={() => navigation.goBack()}
        />
        <View style={styles.container}>
          <Text style={styles.title}>Reset your password</Text>
          <Text style={styles.description}>
            Enter your registered email, and we'll send you a verification code
            to reset your password.
          </Text>

          <View style={styles.inputLabelContainer}>
            <Text style={styles.inputLabel}>Email Address</Text>
          </View>

          <View style={styles.inputContainer}>
            <SimpleTextInput
              placeholder="Enter your email address"
              placeholderTextColor="#EBEBF599"
              color="white"
              onChangeText={email => setEmail(email)}
              secureTextEntry={false}
              borderRadius={10}
              height={wp('14%')}
              fontWeight="600"
              icon={emailInputIcon}
              backgroundColor={'#7676803D'}
            />
          </View>

          <View style={styles.buttonContainer}>
            <ButtonComponent
              width={windowWidth * 0.9}
              height={wp('13%')}
              backgroundColor="rgba(255, 255, 255, 1)"
              fontSize={16}
              onPress={handleRecoverPassword}
              borderRadius={13}
              fontWeight={'600'}
              Buttontitle={'Send Code'}
              color={'black'}
              justifyContent={'center'}
              alignSelf={'center'}
              textAlign={'center'}
              textStyle={{textDecorationLine: 'none'}}
            />
          </View>

          <View style={styles.rememberContainer}>
            <Text style={styles.rememberText}>Remember password?</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('loginscreen')}>
              <Text style={styles.loginText}> Login</Text>
            </TouchableOpacity>
          </View>

          <CustomAlert
            visible={showAlert}
            title="Invalid Email"
            message="Please enter a valid email address."
            onClose={() => setShowAlert(false)}
          />
          <SpinnerComponent loading={loading} />
        </View>
      </>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    paddingHorizontal: 20,
  },
  backContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: hp('5%'),
  },
  backIcon: {
    width: 24,
    height: 24,
    marginRight: 10,
  },
  backText: {
    fontSize: 16,
    color: 'white',
    fontWeight: '600',
  },
  title: {
    fontSize: wp('7.7%'),
    fontWeight: '600',
    color: 'white',
    marginBottom: 10,
    marginTop: hp('5%'),
    alignSelf: 'flex-start',
  },
  description: {
    fontSize: 15,
    color: '#EBEBF599',
    marginBottom: 30,
  },
  inputLabelContainer: {
    width: '100%',
    marginBottom: hp('1%'),
  },
  inputLabel: {
    fontSize: 14,
    color: 'white',
    fontWeight: '600',
  },
  inputContainer: {
    width: '100%',
    marginBottom: 20,
  },
  buttonContainer: {
    marginTop: hp('2%'),
  },
  rememberContainer: {
    width: wp('90%'),
    justifyContent: 'center',
    flexDirection: 'row',
    marginTop: wp('80%'),
  },
  rememberText: {
    fontSize: 14,
    color: 'white',
  },
  loginText: {
    fontSize: 14,
    color: 'green',
    textDecorationLine: 'underline',
  },
});

export default ForgotPasswordScreen;
