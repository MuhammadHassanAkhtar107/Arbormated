import React, { useEffect, useState, useCallback } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSelector, useDispatch } from 'react-redux';
import UserService from '../server/userServices';
import { updateUser } from '../redux/slice/userSlice';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import CustomSpinner from '../components/elements/preloader';
import NetInfo from '@react-native-community/netinfo';
import Orientation from 'react-native-orientation-locker';
import LoginScreen from '../screens/loginScreen';
import ForgotPasswordScreen from '../screens/forgetPassword';
import GetCode from '../screens/getCode';
import NewPassword from '../screens/newPassword';
import Profile from '../screens/profile';
import ViewFarms from '../screens/viewFarms';
import WeatherComponent from '../screens/weather/watherScreen';
import RegistrationComponent from '../screens/registrationScreen';
import ThreedturbineView from '../screens/threedturbineView';
import AutomationIrrigationManagement from '../screens/automationIrrigationManagement';
import SensorsScreen from '../screens/sensorsScreen';
import ThreedblockView from '../screens/threedBlockView';
import PersonalInfoScreen from '../components/Account Profile/personalInfoImage';
import AddPhoneNumberScreen from '../components/Account Profile/addphoneNumber';
import AccVerifyCodeScreen from '../components/Account Profile/verifycode';
import PhoneNumberAddedScreen from '../components/Account Profile/phonenumberadded';
import PersonalInfoNumScreen from '../components/Account Profile/PersonalInfonumber';
import ChangePhoneNumberScreen from '../components/Account Profile/Changephonenumber';
import SecSetNewPasswordScreen from '../screens/Security/setNewPassword';
import VerifyOldNumberScreen from '../components/Account Profile/VerifyoldNumber';
import VerifyNewNumberScreen from '../components/Account Profile/VerifynewNumber';
import PhoneNumberChangedScreen from '../components/Account Profile/PhonenumberChanged';
import ChangeEmailScreen from '../components/Account Profile/Changeemail';
import SecChangePasswordScreen from '../screens/Security/changePassword';
import VerifyOldEmailScreen from '../components/Account Profile/VerifyoldEmail';
import VerifyNewEmailScreen from '../components/Account Profile/VerifynewEmail';
import EmailChangedScreen from '../components/Account Profile/EmailChanged';
import SecDisabledTwoFAScreen from '../screens/Security/disabledtwoFA';
import SecPasswordUpdatedScreen from '../screens/Security/passwordupdated';
import SecVerifyTwoFAScreen from '../screens/Security/veriffy2FA';
import SecVerifyIdentityScreen from '../screens/Security/verifyIdentity';
import AccountDeletionSuccessScreen from '../components/DeleteAccount/AccountDeletionsuccess';
import DeleteVerifyCodeScreen from '../components/DeleteAccount/deleteverifycode';
import DeleteVerificationMethodScreen from '../components/DeleteAccount/deleteverificationmethod';
import DeleteAccountVerifyScreen from '../components/DeleteAccount/DeleteAccountverify';
import SubscriptionAndBillingScreen from '../components/Subscription & Billing/SubscriptionAndBilling';
import MqttData from '../components/mqtt/mqttData';
import OtpLogInScreen from '../screens/OtpLogInScreen';
const Stack = createNativeStackNavigator();

function AppRoutes() {
  const dispatch = useDispatch();
  const user = useSelector(state => state.user.user);
  const [isSession, setIsSession] = useState(false);
  const [isPageLoader, setIsPageLoader] = useState(true);
  const [isConnected, setIsConnected] = useState(true);
  const [showAlert, setShowAlert] = useState(false);
  const isFocused = useIsFocused();

  const checkSession = async () => {
    const userProfile = await UserService.getProfile();
    if (userProfile !== 401) {
      dispatch(updateUser(userProfile));
      setIsSession(true);
    } else {
      setIsSession(false);
      dispatch(updateUser(null));
    }
    setIsPageLoader(false);
  };

  useFocusEffect(
    useCallback(() => {
      if (isFocused) {
        checkSession();
      }
    }, [isSession ? '' : checkSession]),
  );

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected);
      if (!state.isConnected) {
        Orientation.lockToPortrait();
      } else {
        Orientation.lockToPortrait();
      }
    });

    checkSession();

    return () => {
      unsubscribe();
      Orientation.unlockAllOrientations();
    };
  }, []);

  if (isPageLoader) {
    return <CustomSpinner loading={true} />;
  }

  if (user && user.role === 2) {
    return (
      <Stack.Navigator
        screenOptions={{ headerShown: false, animation: 'slide_from_left' }}>
        <Stack.Screen
          name="map"
          component={ViewFarms}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="profile"
          component={Profile}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="personalinfoscreen"
          component={PersonalInfoScreen}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="addphonenumberscreen"
          component={AddPhoneNumberScreen}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="accverifycodescreen"
          component={AccVerifyCodeScreen}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="phonenumberaddedscreen"
          component={PhoneNumberAddedScreen}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="personalinfonumscreen"
          component={PersonalInfoNumScreen}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="subscriptionandbilling"
          component={SubscriptionAndBillingScreen}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="changephonenumberscreen"
          component={ChangePhoneNumberScreen}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="verifyoldnumberscreen"
          component={VerifyOldNumberScreen}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="verifynewnumberscreen"
          component={VerifyNewNumberScreen}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="phonenumberchangedscreen"
          component={PhoneNumberChangedScreen}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="changeemailscreen"
          component={ChangeEmailScreen}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="verifyoldemailscreen"
          component={VerifyOldEmailScreen}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="verifynewemailscreen"
          component={VerifyNewEmailScreen}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="emailchangedscreen"
          component={EmailChangedScreen}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="secchangepasswordscreen"
          component={SecChangePasswordScreen}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="verifytwofascreen"
          component={SecVerifyTwoFAScreen}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="verifyidentityscreen"
          component={SecVerifyIdentityScreen}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="secnewpasswordupdatedscreen"
          component={SecSetNewPasswordScreen}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="secpasswordupdatedscreen"
          component={SecPasswordUpdatedScreen}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="loginscreen"
          component={LoginScreen}
          screenOptions={{ headerShown: false }}
        />

        <Stack.Screen
          name="secdisabledtwofascreen"
          component={SecDisabledTwoFAScreen}
          screenOptions={{ headerShown: false }}
        />

        <Stack.Screen
          name="deleteaccountverifyscreen"
          component={DeleteAccountVerifyScreen}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="deleteverificationmethodscreen"
          component={DeleteVerificationMethodScreen}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="deleteverifycodescreen"
          component={DeleteVerifyCodeScreen}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="accountdeletionsuccessscreen"
          component={AccountDeletionSuccessScreen}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="weatherhistory"
          component={WeatherComponent}
          screenOptions={{ headerShown: false }}
        />

        <Stack.Screen
          name="threedturbineview"
          component={ThreedturbineView}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="automationirrigationmanagement"
          component={AutomationIrrigationManagement}
          screenOptions={{ headerShown: false }}
        />

        <Stack.Screen
          name="sensorscreen"
          component={SensorsScreen}
          screenOptions={{ headerShown: false }}
        />

        <Stack.Screen
          name="mqttdata"
          component={MqttData}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="threedblockview"
          component={ThreedblockView}
          screenOptions={{ headerShown: false }}
        />
      </Stack.Navigator>
    );
  } else {
    return (
      <Stack.Navigator
        screenOptions={{ headerShown: false, animation: 'slide_from_left' }}>
        <Stack.Screen
          name="loginscreen"
          component={LoginScreen}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="otplogInscreen"
          component={OtpLogInScreen}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="registrationcomponent"
          component={RegistrationComponent}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="ForgotPasswordScreen"
          component={ForgotPasswordScreen}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="getcode"
          component={GetCode}
          screenOptions={{ headerShown: false }}
        />
        <Stack.Screen
          name="newpassword"
          component={NewPassword}
          screenOptions={{ headerShown: false }}
        />
      </Stack.Navigator>
    );
  }
}

export default AppRoutes;
