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

function PersonalInfoNumScreen() {
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const [nameModalVisible, setNameModalVisible] = useState(false);
  const [lastNameModalVisible, setLastNameModalVisible] = useState(false);
  const [firstName, setFirstName] = useState('Willy');
  const [lastName, setLastName] = useState('Ramadhan Kosasih');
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
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          <View style={styles.profileContainer}>
            <Image
              source={require('../../../assets/avatar.png')}
              style={styles.profileImage}
            />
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
              value: firstName,
              onPress: () => setNameModalVisible(true),
            },
            {
              label: 'Last Name',
              value: lastName,
              onPress: () => setLastNameModalVisible(true),
            },
            {
              label: 'Phone Number',
              value: '+1**********4',
              onPress: () => navigation.navigate('changephonenumberscreen'),
            },
            {
              label: 'Email',
              value: 'w**********4@gmail.com',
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
              <View style={styles.redIndicator} />

              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Profile Picture</Text>
                <TouchableOpacity
                  onPress={() => setModalVisible(false)}
                  style={styles.closeButton}>
                  <Image
                    source={require('../../../assets/grey-cross.png')}
                    style={styles.closeIcon}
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
              <View style={styles.redIndicator} />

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
                  onPress={() => {
                    setNameModalVisible(false); // Close Modal
                  }}
                  style={styles.modalIcon}>
                  <Image
                    source={require('../../../assets/tickgreen.png')}
                    style={styles.tickIcon}
                  />
                </TouchableOpacity>
              </View>

              {/* Text Input Field */}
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
        {/* Last Name Modal */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={lastNameModalVisible}
          onRequestClose={() => setLastNameModalVisible(false)}>
          <View style={styles.modalContainer1}>
            <View style={styles.modalContent1}>
              <View style={styles.redIndicator} />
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    // paddingHorizontal: wp('4%'),
    paddingTop: hp('6%'),
  },
  modalHeader1: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: hp('2%'),
  },
  redIndicator: {
    width: wp('15%'),
    height: hp('1%'),
    backgroundColor: '#EBEBF54D',
    borderRadius: 10,
    alignSelf: 'center',
    bottom: hp('1.5%'),
    marginBottom: hp('2%'),
  },
  modalIcon: {
    padding: hp('1%'),
  },
  modalHeader: {
    // flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: wp('3%'), // Ensure proper spacing
    marginBottom: hp('1%'),
  },
  crossIcon: {
    width: wp('6%'),
    height: hp('3%'),
    resizeMode: 'contain',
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
  closeButton: {
    padding: hp('1%'),
    zIndex: 1, // Ensures it's clickable
    backgroundColor: 'red',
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
    padding: hp('1.5%'),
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
    width: wp('90%'),
  },
  rightArrow: {
    width: wp('3%'),
    height: hp('3%'),
    resizeMode: 'contain',
    tintColor: '#EBEBF580',
  },
  descriptionContainer: {
    marginLeft: wp('3%'),
    marginTop: hp('1%'),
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
    marginLeft: wp('3%'),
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
    width: wp('98%'),
    marginTop: hp('60%'),
    backgroundColor: '#1c1c1e',
    padding: hp('3%'),
    borderRadius: 10,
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
    color: '#FFFFFF',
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
    marginHorizontal: wp('2.5%'),
  },
  modalImage: {
    width: wp('10%'),
    height: hp('10%'),
    resizeMode: 'contain',
  },
  imageText: {
    marginTop: hp('1%'),
    fontSize: hp('2%'),
  },
  // imageText1: {
  //   marginTop: hp('1%'),
  //   fontSize: hp('2%')
  // },
  closeIcon: {
    width: wp('6%'),
    height: hp('3%'),
    resizeMode: 'contain',
    left: wp('43%'),
    bottom: hp('6%'),
  },
  imageWrapper: {
    backgroundColor: '#7676803D',
    width: wp('44%'),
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
  imageText: {
    color: 'white',
    fontSize: 12,
    textAlign: 'center',
    flexShrink: 1,
    width: '100%',
  },
});

export default PersonalInfoNumScreen;
