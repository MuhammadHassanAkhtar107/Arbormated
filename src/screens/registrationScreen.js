import {StyleSheet, Text, TextInput, View} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useNavigation} from '@react-navigation/native';
import TextInputSimple from '../components/elements/textinputSimpleComponent';
import ButtonComponent from '../components/elements/buttonComponent';
import SpinnerComponent from '../components/elements/spinnerComponent';
import CustomAlert from '../components/elements/customAlertComponent';
import UserService from '../server/userServices';
import HeaderComponent2 from '../components/elements/HeaderComponent2';
const RegistrationComponent = () => {
  const navigation = useNavigation();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [signupType, setSignUpType] = useState('Email');
  const [loading, setLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);

  const handleRegisterProfile = async () => {
    if (
      firstName !== '' &&
      lastName !== '' &&
      email !== null &&
      password !== null
    ) {
      try {
        setLoading(true);
        const res = await UserService.registerProfile(
          firstName,
          lastName,
          email,
          password,
          signupType,
        );
      } catch (error) {
      } finally {
        setLoading(false);
      }
    } else {
      setShowAlert(true);
    }
  };
  return (
    <View style={styles.container}>
      <HeaderComponent2
        HeaderText={'Registration'}
        lineBottom={false}
        onBackPress={() => navigation.goBack()}
      />
      <View style={styles.TopViewLinesStyle}>
        <View style={styles.FirstViewLineStyle} />
        <View style={styles.SecThirdViewLineStyle} />
        <View style={styles.SecThirdViewLineStyle} />
      </View>
      <Text style={styles.CreateAccountText}>Create account</Text>
      <View style={styles.TextInputStyle}>
        <TextInput
          placeholder="First Name"
          style={styles.placeHolderStyle}
          placeholderTextColor={'white'}
          onChangeText={e => setFirstName(e)}
        />
        <TextInput
          placeholder="Second Name"
          placeholderTextColor={'white'}
          style={styles.placeHolderStyle}
          onChangeText={e => setLastName(e)}
        />
      </View>
      <TextInput
        placeholder="Gmail"
        placeholderTextColor={'white'}
        style={styles.gmailPlaceHolderStyle}
        onChangeText={e => setEmail(e)}
      />
      <TextInputSimple
        placeholder={'Password (must be 8 characters)'}
        placeholderColor={'white'}
        width={wp('92%')}
        height={hp('6%')}
        borderRadius={6}
        backgroundColor="#BBBBC03D"
        marginTop={hp('2%')}
        paddingLeft={wp('3%')}
        eyeIcon={true}
        color={'white'}
        onChangeText={e => setPassword(e)}
      />
      <TextInputSimple
        placeholder={'Repeat Password'}
        placeholderColor={'white'}
        width={wp('92%')}
        height={hp('6%')}
        borderRadius={6}
        backgroundColor="#BBBBC03D"
        marginTop={hp('2%')}
        paddingLeft={wp('3%')}
        eyeIcon={true}
        color={'white'}
      />
      <ButtonComponent
        Buttontitle={'Create account'}
        backgroundColor={'#2DB56A'}
        onPress={handleRegisterProfile}
        width={wp('92%')}
        padding={'3.2%'}
        borderRadius={6}
        color={'#000'}
        justifyContent={'center'}
        textAlign={'center'}
        marginTop={'10%'}
        textStyle={{textDecorationLine: 'none'}}
        fontSize={hp('2.15%')}
      />
      <View style={styles.OrRegistrationLines}>
        <View style={styles.LineViewStyle} />
        <Text style={styles.OrRegistrationText}>Or registration with</Text>
        <View style={styles.LineViewStyle} />
      </View>
      <ButtonComponent
        padding={'3.5%'}
        width={wp('92%')}
        borderRadius={6}
        Buttontitle={'Continue with Google'}
        color={'white'}
        justifyContent={'center'}
        textAlign={'center'}
        borderColor={'#EBEBF54D'}
        borderWidth={1}
        marginTop={'5%'}
        textStyle={{textDecorationLine: 'none'}}
        fontWeight={'800'}
        icon={require('../../assets/Googlelogo.png')}
        flexDirection={'row'}
      />
      <ButtonComponent
        padding={'3.5%'}
        width={wp('92%')}
        borderRadius={6}
        Buttontitle={'Continue with Apple'}
        color={'white'}
        justifyContent={'center'}
        textAlign={'center'}
        borderColor={'#EBEBF54D'}
        borderWidth={1}
        marginTop={'5%'}
        textStyle={{textDecorationLine: 'none'}}
        fontWeight={'800'}
        icon={require('../../assets/AppleLogo.png')}
        flexDirection={'row'}
      />
      <View style={styles.LastTextViewStyle}>
        <Text style={styles.lasttextStyle}>
          By creating an account or signing you agree to our
          <Text style={styles.termConditionText}>Terms and Conditions</Text>
        </Text>
      </View>
      <SpinnerComponent loading={loading} />
      <CustomAlert
        visible={showAlert}
        title="Alert!"
        message="Please Enter the data"
        onClose={() => setShowAlert(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    alignSelf: 'center',
    alignItems: 'center',
  },
  ArrowBackStyle: {
    marginLeft: wp('10%'),
    flexDirection: 'row',
    marginTop: hp('6%'),
    width: wp('100%'),
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  registrationText: {
    color: 'white',
    marginLeft: wp('2%'),
    fontSize: hp('2.2%'),
    fontWeight: '600',
  },
  TopViewLinesStyle: {
    marginTop: hp('1%'),
    flexDirection: 'row',
    width: wp('100%'),
    height: hp('1%'),
    justifyContent: 'space-evenly',
  },
  FirstViewLineStyle: {
    height: hp('0.6%'),
    width: wp('28%'),
    backgroundColor: '#2DB56A',
    borderRadius: 6,
  },
  SecThirdViewLineStyle: {
    height: hp('0.6%'),
    width: wp('28%'),
    backgroundColor: '#78788052',
    borderRadius: 6,
  },
  CreateAccountText: {
    fontWeight: '600',
    fontSize: wp('7.8%'),
    color: 'white',
    marginLeft: wp('7%'),
    width: wp('100%'),
    justifyContent: 'flex-start',
    marginTop: '7%',
  },
  TextInputStyle: {
    flexDirection: 'row',
    width: wp('100%'),
    justifyContent: 'space-evenly',
    marginTop: hp('4%'),
  },
  placeHolderStyle: {
    width: wp('44%'),
    height: hp('6%'),
    borderRadius: 6,
    paddingLeft: wp('3%'),
    backgroundColor: '#BBBBC03D',
    color: '#fff',
  },
  gmailPlaceHolderStyle: {
    width: wp('92%'),
    height: hp('6%'),
    borderRadius: 6,
    paddingLeft: wp('3%'),
    backgroundColor: '#BBBBC03D',
    marginTop: hp('2%'),
    alignSelf: 'center',
    color: '#fff',
  },
  OrRegistrationLines: {
    width: wp('92%'),
    flexDirection: 'row',
    marginTop: hp('3%'),
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  LineViewStyle: {
    width: wp('23%'),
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
  },
  lasttextStyle: {
    fontSize: 15,
    color: '#EBEBF599',
    textAlign: 'center',
    marginTop: hp('2%'),
  },
  termConditionText: {
    fontSize: 15,
    color: '#2DB56A',
    textDecorationLine: 'underline',
    alignItems: 'center',
    alignSelf: 'center',
    alignContent: 'center',
  },
});
export default RegistrationComponent;
