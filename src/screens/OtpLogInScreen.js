import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useNavigation} from '@react-navigation/native';
import HeaderComponent2 from '../components/elements/HeaderComponent2';
import UserService from '../server/userServices';
import SpinnerComponent from '../components/elements/spinnerComponent';
import {useDispatch} from 'react-redux';
import {updateUser} from '../redux/slice/userSlice';

function OtpLogInScreen({route}) {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {email} = route.params;

  const [code, setCode] = useState(['', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputs = useRef([]);

  const handleChange = (text, index) => {
    if (/^\d$/.test(text) || text === '') {
      // Allow only numbers
      let newCode = [...code];
      newCode[index] = text;
      setCode(newCode);

      // Move to next input if a number is entered
      if (text !== '' && index < 4) {
        inputs.current[index + 1].focus();
      }
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  const handleOtp = async () => {
    const newCode = code.join('');
    try {
      setLoading(true);
      const res = await UserService.getOtp(email, newCode);

      if (res.status === 200) {
        const userProfile = await UserService.getProfile();
        dispatch(updateUser(userProfile));

        navigation.navigate('map');
        setLoading(false);
      }
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <HeaderComponent2
        HeaderText={'2 Step verification'}
        onBackPress={() => navigation.goBack()}
        lineBottom={false}
      />
      <View style={styles.container}>
        <Text style={styles.heading}>Security check</Text>
        <Text style={styles.description}>
          We've sent a code to
          <Text style={{color: '#fff'}}> {email}</Text> Enter it below to
          continue.
        </Text>

        <View style={styles.otpContainer}>
          {code.map((digit, index) => (
            <TextInput
              key={index}
              ref={ref => (inputs.current[index] = ref)}
              style={[
                styles.otpBox,
                activeIndex === index && styles.activeOtpBox,
              ]}
              keyboardType="number-pad"
              maxLength={1}
              value={digit}
              onChangeText={text => handleChange(text, index)}
              onKeyPress={e => handleKeyPress(e, index)}
              onFocus={() => setActiveIndex(index)}
            />
          ))}
        </View>

        <TouchableOpacity style={styles.submitButton} onPress={handleOtp}>
          <Text style={styles.buttonText}>Verify Code</Text>
        </TouchableOpacity>

        <View style={styles.resendContainer}>
          <Text style={styles.didNotReceiveText}>I didn't receive a code?</Text>
          <TouchableOpacity>
            <Text style={styles.resendText}>Resend</Text>
          </TouchableOpacity>
        </View>
      </View>
      <SpinnerComponent loading={loading} />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    paddingHorizontal: wp('4%'),
  },
  topLeftIcon: {
    position: 'absolute',
    marginTop: hp('5%'),
    marginLeft: wp('4%'),
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: hp('3%'),
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hp('50%'),
  },
  didNotReceiveText: {
    color: 'gray',
    fontSize: hp('2%'),
  },
  resendText: {
    color: '#2DB56A',
    fontSize: hp('2%'),
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
  otpBox: {
    width: wp('15%'),
    height: hp('8%'),
    borderWidth: 1,
    textAlign: 'center',
    color: 'white',
    fontSize: hp('4%'),
    borderRadius: 8,
    marginHorizontal: wp('2%'),
    backgroundColor: '#7676803D',
  },
  activeOtpBox: {
    borderColor: '#2DB56A',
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
    fontSize: hp('3%'),
    fontWeight: 'bold',
    marginTop: hp('6%'),
  },
  arrowImage: {
    width: wp('10%'),
    height: hp('5%'),
    resizeMode: 'contain',
  },
  description: {
    color: 'gray',
    fontSize: hp('2%'),
    marginTop: hp('1%'),
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#7676803D',
    borderRadius: 8,
    paddingHorizontal: wp('2%'),
    marginTop: hp('3%'),
    borderWidth: 1,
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
    marginTop: hp('3%'),
    backgroundColor: 'white',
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

export default OtpLogInScreen;
