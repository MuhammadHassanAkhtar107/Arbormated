import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Keyboard,
  TouchableWithoutFeedback,
  Image,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import CustomAlert from '../components/elements/customAlertComponent';
import ButtonComponent from '../components/elements/buttonComponent';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const GetCode = ({route}) => {
  const navigation = useNavigation();
  const {email} = route.params;
  const inputRefs = [useRef(), useRef(), useRef(), useRef(), useRef()];
  const [otp, setOtp] = useState(['', '', '', '', '']);
  const [activeIndex, setActiveIndex] = useState(null);
  const [showAlert, setShowAlert] = useState(false);

  useEffect(() => {
    setActiveIndex(0);
  }, []);

  const pressKeyboard = () => {
    Keyboard.dismiss();
  };

  const handleTextChange = (index, text) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text.length === 1 && index < inputRefs.length - 1) {
      inputRefs[index + 1].current.focus();
      setActiveIndex(index + 1);
    }
  };

  const navigateToNewPassword = () => {
    if (otp.join('').length === 5) {
      navigation.navigate('newpassword', {otp: otp.join(''), email});
    } else {
      setShowAlert(true);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={pressKeyboard}>
      <View style={styles.container}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backContainer}>
          <Image
            style={styles.imagearrow}
            source={require('../../assets/leftarrowwhite.png')}
          />
          <Text style={styles.backText}>Verify Code</Text>
        </TouchableOpacity>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Verify your identity</Text>
          <Text style={styles.description}>
            We’ve sent a code to {email}. Enter the code below to proceed.
          </Text>
        </View>

        <View style={styles.inputContainer}>
          {otp.map((_, index) => (
            <TextInput
              key={index}
              keyboardType="numeric"
              secureTextEntry={false}
              style={[
                styles.codeInput,
                {borderColor: activeIndex === index ? 'green' : 'transparent'},
              ]}
              maxLength={1}
              onChangeText={text => handleTextChange(index, text)}
              ref={inputRefs[index]}
              onFocus={() => setActiveIndex(index)}
            />
          ))}
        </View>

        <View style={styles.buttonContainer}>
          <ButtonComponent
            width={wp('80.6%')}
            height={hp('5.9%')}
            backgroundColor="#fff"
            fontSize={18}
            onPress={navigateToNewPassword}
            borderRadius={10}
            fontWeight={'700'}
            Buttontitle={'Verify & Proceed'}
            color={'#000'}
            textAlign={'center'}
            textStyle={{textDecorationLine: 'none'}}
            justifyContent={'center'}
          />
        </View>

        <View style={styles.resendContainer}>
          <Text style={styles.resendText}>I didn't receive the code?</Text>
          <TouchableOpacity>
            <Text style={styles.resendLink}> Resend</Text>
          </TouchableOpacity>
        </View>

        <CustomAlert
          visible={showAlert}
          title="Code Filled"
          message="All code inputs are filled."
          onClose={() => setShowAlert(false)}
        />
      </View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#000',
  },
  titleContainer: {
    top: -hp('13%'),
    alignSelf: 'flex-start',
    left: 20,
  },
  title: {
    fontSize: hp('3.5%'),
    fontWeight: '700',
    color: '#fff',
  },
  description: {
    fontSize: hp('2%'),
    fontWeight: '400',
    color: '#ccc',
    marginTop: hp('1%'),
    paddingHorizontal: wp('10%'),
  },
  topContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    top: hp('6%'),
    width: '90%',
    justifyContent: 'space-between',
  },
  buttonContainer: {
    marginTop: 20,
    top: -hp('10%'),
  },
  arrowButton: {
    padding: 10,
  },
  arrowIcon: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
    left: -wp('5%'),
  },
  ForgerPassword: {
    fontSize: hp('2.2%'),
    fontWeight: '600',
    color: '#fff',
    left: -wp('55%'),
  },
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: hp('4.7%'),
    top: -hp('10%'),
  },
  codeInput: {
    height: hp('5.8%'),
    width: hp('5.8%'),
    borderWidth: 2,
    borderRadius: 6,
    color: '#fff',
    fontSize: hp('2.2%'),
    fontWeight: '600',
    textAlign: 'center',
    marginHorizontal: wp('2%'),
    backgroundColor: '#7676803D',
  },
  resendContainer: {
    flexDirection: 'row',
    marginTop: hp('2%'),
  },
  resendText: {
    fontSize: hp('2%'),
    color: '#EBEBF599',
    top: hp('35%'),
  },
  resendLink: {
    fontSize: hp('2%'),
    color: 'green',
    textDecorationLine: 'underline',
    top: hp('35%'),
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
});

export default GetCode;
