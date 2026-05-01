import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Modal,
  TextInput,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useNavigation} from '@react-navigation/native';
import HeaderComponent from '../elements/headerComponent';
import arroeIcon from '../../../assets/leftarrowwhite.png';
import {useSelector} from 'react-redux';
import SDK from '../../../env';

function PersonalInfoScreen() {
  const navigation = useNavigation();
  const user = useSelector(state => state.user.user);
  const [modalVisible, setModalVisible] = useState(false);
  const [nameModalVisible, setNameModalVisible] = useState(false);
  const [lastNameModalVisible, setLastNameModalVisible] = useState(false);
  const [firstName, setFirstName] = useState(user.firstName || '');
  const [lastName, setLastName] = useState(user.lastName || '');
  const [isFirstNameValid, setIsFirstNameValid] = useState(true);
  const [isLastNameValid, setIsLastNameValid] = useState(true);

  const validateName = text => {
    const isValid = /^[A-Za-z]+$/.test(text);
    setIsFirstNameValid(isValid);
    setFirstName(text);
  };

  const validateLastName = text => {
    const isValid = /^[A-Za-z]+$/.test(text);
    setIsLastNameValid(isValid);
    setLastName(text);
  };

  return (
    <>
      <View style={styles.container}>
        <HeaderComponent
          arrowIcon={arroeIcon}
          title={'Personal Info'}
          onPressGoback={() => navigation.goBack()}
        />

        <ScrollView
          style={{marginTop: hp('3%')}}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          <View style={styles.profileContainer}>
            {user ? (
              <Image
                style={[styles.profileImage]}
                source={
                  user.avatar
                    ? // ? {uri: SDK.imagesCDN.profileImages + '/' + user.avatar}
                      require('../../../assets/profileimage.png')
                    : require('../../../assets/profileimage.png')
                }
              />
            ) : null}
            <TouchableOpacity onPress={() => setModalVisible(true)}>
              <Image
                source={require('../../../assets/green-camera.png')}
                style={styles.greenImage}
              />
            </TouchableOpacity>
          </View>

          {[
            {
              label: 'First Name',
              value: firstName || 'N/A',
              onPress: () => setNameModalVisible(true),
            },
            {
              label: 'Last Name',
              value: lastName || 'N/A',
              onPress: () => setLastNameModalVisible(true),
            },
            {
              label: 'Phone Number',
              value: user.phone || '(Add phone number)',
              onPress: () => navigation.navigate('addphonenumberscreen'),
            },
            {
              label: 'Email',
              value: user.email || 'N/A',
              onPress: () => navigation.navigate('changeemailscreen'),
            },
          ].map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.profileContainerColumn}
              onPress={item.onPress}>
              <View style={styles.rowContainer}>
                <Text style={styles.bigHeading}>{item.label}</Text>
                <View style={{flex: 1}} />
                <Image
                  source={require('../../../assets/rightarrow.png')}
                  style={styles.rightArrow}
                />
              </View>
              <View style={styles.descriptionContainer}>
                <Text style={styles.description}>{item.value}</Text>
              </View>
              <View style={styles.lineelement}></View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}>
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Profile Picture</Text>
                <TouchableOpacity
                  onPress={() => setModalVisible(false)}
                  style={styles.closeButtonAA}>
                  <Image
                    source={require('../../../assets/grey-cross.png')}
                    style={{
                      height: hp('4%'),
                      width: wp('6%'),
                      resizeMode: 'contain',
                    }}
                  />
                </TouchableOpacity>
              </View>

              <View style={styles.modalRow}>
                <TouchableOpacity style={styles.imageContainer}>
                  <View style={styles.imageWrapper}>
                    <Image
                      source={require('../../../assets/grey-camera.png')}
                      style={styles.modalImage}
                    />
                    <Text style={styles.imageText}>Take Photo</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.imageContainer}>
                  <View style={styles.imageWrapper}>
                    <Image
                      source={require('../../../assets/grey-gallery.png')}
                      style={styles.modalImage}
                    />
                    <View style={styles.textWrapper}>
                      <Text style={styles.imageText}>Gallery</Text>
                      <Text style={styles.imageText}>
                        Supported Format (5MB)
                      </Text>
                      <Text style={styles.imageText}>JPG, PNG, HEIC</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        <Modal
          animationType="slide"
          transparent={true}
          visible={nameModalVisible}
          onRequestClose={() => setNameModalVisible(false)}>
          <View style={styles.modalContainer1}>
            <View style={styles.modalContent1}>
              <View style={styles.modalHeader1}>
                <TouchableOpacity
                  onPress={() => setNameModalVisible(false)}
                  style={styles.modalIcon}>
                  <Image
                    source={require('../../../assets/grey-cross.png')}
                    style={styles.crossIcon}
                  />
                </TouchableOpacity>

                <Text style={styles.modalTitle1}>First Name</Text>

                <TouchableOpacity
                  onPress={() => setNameModalVisible(false)}
                  style={styles.modalIcon}>
                  <Image
                    source={require('../../../assets/tickgreen.png')}
                    style={styles.tickIcon}
                  />
                </TouchableOpacity>
              </View>
              <TextInput
                style={[
                  styles.inputField,
                  {borderColor: isFirstNameValid ? 'green' : 'red'},
                ]}
                placeholder="Enter First Name"
                placeholderTextColor="white"
                value={firstName}
                onChangeText={validateName}
              />
            </View>
          </View>
        </Modal>

        {/* Modal for Last Name */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={lastNameModalVisible}
          onRequestClose={() => setLastNameModalVisible(false)}>
          <View style={styles.modalContainer1}>
            <View style={styles.modalContent1}>
              <View style={styles.modalHeader1}>
                <TouchableOpacity
                  onPress={() => setLastNameModalVisible(false)}
                  style={styles.modalIcon}>
                  <Image
                    source={require('../../../assets/grey-cross.png')}
                    style={styles.crossIcon}
                  />
                </TouchableOpacity>

                <Text style={styles.modalTitle1}>Last Name</Text>

                <TouchableOpacity
                  onPress={() => setLastNameModalVisible(false)}
                  style={styles.modalIcon}>
                  <Image
                    source={require('../../../assets/tickgreen.png')}
                    style={styles.tickIcon}
                  />
                </TouchableOpacity>
              </View>

              <TextInput
                style={[
                  styles.inputField,
                  {borderColor: isLastNameValid ? 'green' : 'red'},
                ]}
                placeholder="Enter Last Name"
                placeholderTextColor="white"
                value={lastName}
                onChangeText={validateLastName}
              />
            </View>
          </View>
        </Modal>
      </View>
    </>
  );
}

// Styles remain unchanged
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  modalHeader1: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: hp('2%'),
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '70%',
    marginLeft: wp('30%'),
    marginBottom: hp('1%'),
  },
  modalIcon: {
    // padding: hp('1%'),
  },
  tickIcon: {
    width: wp('9%'),
    height: hp('5%'),
    resizeMode: 'contain',
  },
  topLeftIcon: {
    position: 'absolute',
    marginTop: hp('5%'),
    marginLeft: wp('4%'),
  },
  closeButtonAA: {
    // top: 5,
    // right: wp('1%'),
  },
  closeIcon1: {
    width: hp('3%'),
    height: hp('3%'),
    resizeMode: 'contain',
  },
  closeButton1: {
    backgroundColor: 'gray',
    paddingVertical: hp('1%'),
    paddingHorizontal: wp('5%'),
    borderRadius: 8,
    marginTop: hp('1%'),
  },
  inputField: {
    width: '100%',
    padding: hp('1%'),
    paddingLeft: wp('4%'),
    backgroundColor: '#7676803D',
    color: 'white',
    borderRadius: 8,
    fontSize: hp('2%'),
    marginBottom: hp('2%'),
    borderWidth: 2, // Border added to reflect validation
  },
  closeButtonText: {
    color: 'white',
    fontSize: hp('2%'),
  },
  arrowImage: {
    width: wp('10%'),
    height: hp('5%'),
    resizeMode: 'contain',
  },
  arrowText: {
    color: '#fff',
    fontSize: hp('2%'),
    marginLeft: wp('2%'),
    fontWeight: '600',
  },
  profileContainer: {
    alignItems: 'center',
    marginBottom: hp('3%'),
  },
  profileImage: {
    width: wp('30%'),
    height: hp('15%'),
    resizeMode: 'contain',
  },
  greenImage: {
    width: wp('20%'),
    height: hp('6%'),
    resizeMode: 'contain',
    marginLeft: wp('21%'),
    marginTop: -hp('6%'),
  },
  profileContainerColumn: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    marginBottom: hp('2%'),
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: wp('5%'),
  },
  rightArrow: {
    width: hp('1.7%'),
    height: hp('1.7%'),
    resizeMode: 'contain',
    tintColor: '#EBEBF580',
  },
  descriptionContainer: {
    marginLeft: wp('5%'),
  },
  description: {
    fontSize: 14,
    color: '#EBEBF599',
    fontWeight: '400',
  },
  bigHeading: {
    color: '#fff',
    fontSize: hp('2.2%'),
    fontWeight: '400',
  },
  lineelement: {
    width: wp('95%'),
    height: hp('0.1%'),
    borderWidth: 0.6,
    borderColor: '#545458A6',
    marginTop: hp('2%'),
    left: wp('2%'),
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer1: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: wp('100%'),
    marginTop: hp('67%'),
    backgroundColor: '#1c1c1e',
    padding: hp('3%'),
    borderTopRightRadius: wp('3%'),
    borderTopLeftRadius: wp('3%'),
    alignItems: 'center',
  },
  modalContent1: {
    width: wp('98%'),
    marginTop: hp('75%'),
    backgroundColor: '#1c1c1e',
    padding: hp('3%'),
    borderRadius: 10,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: hp('2.5%'),
    fontWeight: '600',
    color: '#FFF',
    marginBottom: hp('2%'),
  },
  modalTitle1: {
    fontSize: hp('2.5%'),
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: hp('2%'),
  },
  modalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  imageContainer: {
    alignItems: 'center',
    marginHorizontal: wp('2%'),
    marginBottom: hp('5%'),
  },
  modalImage: {
    width: wp('10%'),
    height: hp('10%'),
    resizeMode: 'contain',
  },
  imageWrapper: {
    backgroundColor: '#7676803D',
    width: wp('43%'),
    height: hp('20%'),
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  crossIcon: {
    width: wp('6%'),
    height: hp('3%'),
    resizeMode: 'contain',
  },
  imageText: {
    color: 'rgba(235, 235, 245, 0.6)',
    fontSize: hp('1.6%'),
    textAlign: 'center',
    flexShrink: 1,
    width: '100%',
  },
});

export default PersonalInfoScreen;
