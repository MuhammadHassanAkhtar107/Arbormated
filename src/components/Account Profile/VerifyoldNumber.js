import React, {useState, useRef} from 'react';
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

function VerifyOldNumberScreen() {
  const navigation = useNavigation();
  const [code, setCode] = useState(['', '', '', '', '']);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputs = useRef([]);

  // Handle TextInput changes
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

  // Handle backspace key to move to previous box
  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  return (
    <>
      <HeaderComponent2
        HeaderText={'Verify Code (Old Number)'}
        onBackPress={() => navigation.goBack()}
        lineBottom={false}
      />
      <View style={styles.container}>
        <Text style={styles.heading}>Verify your Old number</Text>
        <Text style={styles.description}>
          We’ve sent a code to your old phone number +12015551234. Enter the
          code below to proceed.
        </Text>
        <View style={styles.otpContainer}>
          {code.map((digit, index) => (
            <TextInput
              key={index}
              ref={ref => (inputs.current[index] = ref)}
              style={[
                styles.otpBox,
                activeIndex === index && styles.activeOtpBox, // Change border color when active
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

        {/* Submit Button */}
        <TouchableOpacity
          style={styles.submitButton}
          onPress={() => navigation.navigate('verifynewnumberscreen')}>
          <Text style={styles.buttonText}>Verify Code</Text>
        </TouchableOpacity>

        {/* "Did not receive the code?" and "Resend" */}
        <View style={styles.resendContainer}>
          <Text style={styles.didNotReceiveText}>
            I didn’t receive a code?{' '}
          </Text>
          <TouchableOpacity>
            <Text style={styles.resendText}>Resend</Text>
          </TouchableOpacity>
        </View>
        {/* New Email Verification Button */}
        <TouchableOpacity style={styles.emailButton}>
          <Image
            source={require('../../../assets/emailwhite.png')}
            style={styles.emailIcon}
          />
          <Text style={styles.emailButtonText}>
            Inactive number? Send to email
          </Text>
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
    marginTop: hp('44%'), // Place at the bottom
  },
  didNotReceiveText: {
    color: 'gray',
    fontSize: hp('2%'),
  },
  resendText: {
    color: '#2DB56A',
    fontSize: hp('2%'),
    fontWeight: 'bold',
    textDecorationLine: 'underline', // Underline for emphasis
  },
  otpBox: {
    width: wp('15%'),
    height: hp('8%'),
    borderWidth: 1,
    borderColor: 'gray',
    textAlign: 'center',
    color: 'white',
    fontSize: hp('4%'),
    borderRadius: 8,
    marginHorizontal: wp('2%'),
    backgroundColor: '#7676803D',
  },
  activeOtpBox: {
    borderColor: '#2DB56A', // Active box border color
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
  emailButton: {
    flexDirection: 'row',
    backgroundColor: '#000',
    paddingVertical: hp('1.5%'),
    borderRadius: 8,
    borderColor: '#fff',
    borderWidth: 0.4,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: hp('1%'),
  },
  emailIcon: {
    width: wp('6%'),
    height: hp('3%'),
    resizeMode: 'contain',
    marginRight: wp('2%'),
  },
  emailButtonText: {
    color: 'white',
    fontSize: hp('2%'),
    fontWeight: '600',
  },
});

export default VerifyOldNumberScreen;
