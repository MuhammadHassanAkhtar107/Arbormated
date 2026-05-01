import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Modal,
  TouchableOpacity,
} from 'react-native';
import {useDispatch} from 'react-redux';
import {updateUser} from '../redux/slice/userSlice';
import UserService from '../server/userServices';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const windowWidth = Dimensions.get('window').width;
const LogoutPopup = ({logoutModalVisible1, setLogoutModalVisible}) => {
  const dispatch = useDispatch();
  const handleLogOut = async () => {
    await UserService.logoutUser();
    dispatch(updateUser(null));
    setLogoutModalVisible(false);
  };

  return (
    <Modal
      visible={logoutModalVisible1}
      transparent={true}
      animationType="slide"
      onRequestClose={() => setLogoutModalVisible(false)}>
      <View style={styles.modalBackground}>
        <View style={styles.modalContainer1}>
          <Text style={styles.modalTitle1}>Logout</Text>
          <Text style={styles.modalMessage1}>
            Are you sure you want to logout?
          </Text>
          <View style={styles.modalDivider1} />
          <View style={styles.buttonRow1}>
            <TouchableOpacity
              style={[styles.button]}
              onPress={() => setLogoutModalVisible(false)}>
              <Text style={[styles.buttonText]}>Cancel</Text>
            </TouchableOpacity>
            <View style={styles.verticalDivider} />
            <TouchableOpacity style={[styles.button]} onPress={handleLogOut}>
              <Text style={[styles.buttonText2]}>Logout</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: windowWidth * 0.8,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: hp('3%'),
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: hp('2.2%'),
    fontWeight: '700',
    color: '#306B42',
    marginBottom: hp('1%'),
  },
  modalMessage: {
    fontSize: hp('2%'),
    fontWeight: '600',
    color: '#306B42',
    textAlign: 'center',
    marginBottom: hp('2%'),
  },
  modalDivider: {
    height: 1,
    backgroundColor: 'rgba(130, 184, 145, 0.44)',
    width: '100%',
    marginBottom: hp('2%'),
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  buttonText: {
    fontSize: hp('2%'),
    fontWeight: '600',
    textAlign: 'center',
    color: '#fff',
  },
  buttonText2: {
    fontSize: hp('2%'),
    fontWeight: '600',
    textAlign: 'center',
    color: 'rgba(45, 181, 106, 1)',
  },
  modalContainer1: {
    width: wp('85%'),
    // height: hp('24%'),
    // paddingVertical: hp('2%'),
    backgroundColor: 'rgba(30, 30, 30, 1)',
    // padding: 20,
    borderRadius: 10,
    borderWidth: 1,
  },
  modalTitle1: {
    fontSize: hp('2.4%'),
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginTop: hp('2%'),
  },
  modalMessage1: {
    fontSize: hp('1.9%'),
    color: '#fff',
    textAlign: 'center',
    marginTop: 10,
  },
  modalDivider1: {
    width: wp('84%'),
    height: hp('0.3%'),
    backgroundColor: 'rgba(84, 84, 88, 0.65)',
    marginTop: wp('5%'),
    opacity: 0.3,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
  },
  button: {
    flex: 1,
    padding: 12,
    alignItems: 'center',
    borderRadius: 5,
    marginHorizontal: 5,
  },
  buttonRow1: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
  },
  verticalDivider: {
    width: 1,
    backgroundColor: 'rgba(84, 84, 88, 0.65)',
    opacity: 0.3,
    width: wp('0.5%'),
    height: hp('6.7%'),
    top: hp('0.1%'),
  },
});

export default LogoutPopup;
