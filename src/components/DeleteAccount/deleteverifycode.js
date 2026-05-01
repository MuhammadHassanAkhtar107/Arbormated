import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useNavigation} from '@react-navigation/native';
import HeaderComponent2 from '../elements/HeaderComponent2';
import ButtonComponent from '../elements/buttonComponent';

function DeleteVerifyCodeScreen() {
  const navigation = useNavigation();
  const [code, setCode] = useState(['', '', '', '', '']);
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);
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
  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  return (
    <>
      <HeaderComponent2
        HeaderText={'Verify Code'}
        lineBottom={false}
        onBackPress={() => navigation.goBack()}
      />
      <View style={styles.container}>
        <Text style={styles.heading}>Verify your identity</Text>
        <Text style={styles.description}>
          We've sent a code to
          <Text style={{color: '#fff'}}> w**********4@gmail.com</Text>. Enter
          the code below to proceed.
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
        <ButtonComponent
          width={wp('92%')}
          borderRadius={wp('2%')}
          Buttontitle={'Confirm & Delete Account'}
          color={'#000'}
          padding={12}
          backgroundColor={'rgba(255, 69, 58, 1)'}
          textAlign={'center'}
          marginTop={hp('3%')}
          fontSize={wp('4.3%')}
          fontWeight={'600'}
          onPress={() => setModalVisible(true)}
        />
        <View style={styles.resendContainer}>
          <Text style={styles.didNotReceiveText}>
            I didn’t receive a code?{' '}
          </Text>
          <TouchableOpacity>
            <Text style={styles.resendText}>Resend</Text>
          </TouchableOpacity>
        </View>

        <Modal
          visible={modalVisible}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setModalVisible(false)}>
          <View style={styles.modalBackground}>
            <View style={styles.modalContainer}>
              <Text style={styles.modalTitle}>Final Warning!</Text>
              <Text style={styles.modalMessage}>
                Once deleted, your account cannot be recovered. Do you still
                want to continue?
              </Text>

              <View style={styles.modalDivider} />
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('accountdeletionsuccessscreen')
                }>
                <Text style={styles.cancelText}>Yes, delete my account</Text>
              </TouchableOpacity>
              <View style={styles.modalDivider} />
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={styles.continueText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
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
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: hp('3%'),
  },
  modalMessage: {
    fontSize: hp('2%'),
    color: '#fff',
    textAlign: 'center',
  },
  cancelText: {
    color: '#fff',
    fontSize: hp('2.2%'),
    fontWeight: '600',
    color: 'red',
    alignSelf: 'center',
    top: hp('1.5%'),
  },
  continueText: {
    color: '#fff',
    fontSize: hp('2.2%'),
    fontWeight: '400',
    top: hp('1.5%'),
    alignSelf: 'center',
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hp('45%'),
  },
  didNotReceiveText: {
    color: 'gray',
    fontSize: hp('2%'),
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)', // Darker black overlay
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
  },
  modalDivider: {
    width: wp('79%'),
    height: 1,
    backgroundColor: 'rgba(84, 84, 88, 0.65)',
    marginTop: wp('7%'),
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
    color: '#fff',
    fontSize: hp('3.8%'),
    fontWeight: '600',
  },
  arrowImage: {
    width: wp('10%'),
    height: hp('5%'),
    resizeMode: 'contain',
  },
  description: {
    color: 'gray',
    fontSize: hp('2%'),
    marginTop: hp('2%'),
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
    backgroundColor: '#FF453A',
    paddingVertical: hp('1.5%'),
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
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
  modalContainer: {
    width: wp('80%'),
    height: hp('28%'),
    backgroundColor: '#1E1E1EBF',
    borderRadius: 10,
    borderWidth: 1,
    paddingVertical: hp('2%'),
  },
  modalContent: {
    width: wp('80%'),
    backgroundColor: '#1E1E1EBF',
    padding: hp('3%'),
    borderRadius: 10,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: hp('2.3%'),
    fontWeight: '600',
    color: 'white',
    alignSelf: 'center',
    marginBottom: hp('1%'),
  },
  modalText: {
    fontSize: hp('2%'),
    color: 'gray',
    textAlign: 'center',
    marginBottom: hp('2%'),
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  cancelButton: {
    backgroundColor: 'gray',
    paddingVertical: hp('1%'),
    borderRadius: 8,
    width: '45%',
    alignItems: 'center',
  },
  cancelButtonText: {
    color: 'white',
    fontSize: hp('2%'),
    fontWeight: 'bold',
  },
  deleteButton: {
    backgroundColor: '#FF453A',
    paddingVertical: hp('1%'),
    borderRadius: 8,
    width: '45%',
    alignItems: 'center',
  },
  deleteButtonText: {
    color: 'white',
    fontSize: hp('2%'),
    fontWeight: 'bold',
  },
});

export default DeleteVerifyCodeScreen;
