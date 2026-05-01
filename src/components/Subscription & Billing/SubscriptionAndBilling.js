import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Image,
  Pressable,
  Keyboard,
  Modal,
  TextInput,
  ScrollView,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import ButtonComponent from '../elements/buttonComponent';
import HeaderComponent from '../elements/headerComponent';
import arroeIcon from '../../../assets/leftarrowwhite.png';
const SwitchComponent = ({
  value,
  onValueChange,
  modalVisible,
  setModalVisible,
}) => {
  const navigation = useNavigation();
  const [otherReason, setOtherReason] = useState('');
  const [confirmModalVisible, setConfirmModalVisible] = useState(false);
  const [nextModalVisible, setNextModalVisible] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const options = [
    'Too expensive',
    'Not using the service',
    'Found an alternative',
    'Temporary cancellation',
    'Other Reason',
  ];

  const trackWidth = wp('13%');
  const trackHeight = hp('3.9%');
  const thumbSize = hp('3.5%');

  const toggleSwitch = () => {
    onValueChange(!value);
  };
  return (
    <>
      <Pressable
        style={[
          styles.track,
          {
            backgroundColor: value ? '#2DB56A' : 'rgba(228, 57, 57, 0.80)',
            width: trackWidth,
            height: trackHeight,
            borderRadius: 100,
          },
        ]}
        onPress={toggleSwitch}>
        <View
          style={[
            styles.thumb,
            {
              width: thumbSize,
              height: thumbSize,
              borderRadius: thumbSize / 2,
              left: value ? trackWidth - thumbSize - 2 : 2,
            },
          ]}
        />
      </Pressable>

      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>
              Are you sure you want to cancel your subscription?
            </Text>
            <Text style={styles.modalMessage}>
              If you cancel, you will lose access to premium features after
              March 30, 2025. You can still use the service until then.
            </Text>
            <View style={styles.modalDivider} />
            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={[styles.button, styles.cancelButton]}
                onPress={() => setModalVisible(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <View style={styles.verticalDivider} />
              <TouchableOpacity
                style={[styles.button, styles.continueButton]}
                onPress={() => {
                  setModalVisible(false);
                  setNextModalVisible(true);
                }}>
                <Text style={styles.continueText}>Continue</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
      <Modal transparent visible={nextModalVisible} animationType="fade">
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer3}>
            <View style={styles.redIndicator} />
            <Text style={styles.modalTitle}>Reason for Cancellation</Text>
            <Text style={styles.modalsubtitle}>Select Reason</Text>

            {options.map((option, index) => (
              <View
                key={index}
                style={[styles.optionContainer, {paddingVertical: 12}]}>
                <TouchableOpacity
                  style={styles.radioButtonRow}
                  onPress={() => setSelectedOption(option)}>
                  <View style={styles.radioCircle}>
                    {selectedOption === option && (
                      <View style={styles.radioDot} />
                    )}
                  </View>
                  <Text style={styles.radioText}>{option}</Text>
                </TouchableOpacity>

                {option === 'Other Reason' &&
                  selectedOption === 'Other Reason' && (
                    <TextInput
                      style={styles.descriptionInput}
                      placeholder={`Provide your reason to cancel \u000A your subscription.`}
                      value={otherReason}
                      onChangeText={setOtherReason}
                      placeholderTextColor={'rgba(235, 235, 245, 0.6)'}
                    />
                  )}
              </View>
            ))}
            <View style={[styles.buttonRow, {marginTop: hp('3%')}]}>
              <ButtonComponent
                width={wp('42%')}
                padding={wp('3%')}
                color={'#FF453A'}
                Buttontitle={'Cancel'}
                borderColor={'#FF453f'}
                borderWidth={1}
                borderRadius={hp('1%')}
                textAlign={'center'}
                fontSize={hp('2%')}
              />
              <ButtonComponent
                width={wp('42%')}
                padding={wp('3%')}
                color={'#000'}
                Buttontitle={'Proceed'}
                backgroundColor={'#2DB56A'}
                borderRadius={hp('1%')}
                textAlign={'center'}
                fontSize={hp('2%')}
                onPress={() => {
                  setNextModalVisible(false);
                  setConfirmModalVisible(true);
                }}
              />
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        transparent={true}
        visible={confirmModalVisible}
        animationType="fade">
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer1}>
            <Text style={styles.modalTitle}>Subscription Canceled</Text>
            <Text style={styles.modalMessage}>
              Your subscription has been canceled. You will have access until
              March 30, 2025.
            </Text>
            <View style={styles.modalDivider1} />
            <TouchableOpacity
              style={[styles.button, styles.doneButton]}
              onPress={() => {
                onValueChange(false);
                setConfirmModalVisible(false);
              }}>
              <Text style={styles.doneText}>Confirm</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
};

const SubscriptionAndBillingScreen = () => {
  const navigation = useNavigation();
  const [switchState, setSwitchState] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedOption, setSelectedOption] = useState('email');
  const [loadingModalVisible, setLoadingModalVisible] = useState(false);

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.container}>
        <HeaderComponent
          arrowIcon={arroeIcon}
          title="Subscription & Billing"
          onPressGoback={() => navigation.goBack()}
        />
        <View style={{paddingHorizontal: wp('5%')}}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <TouchableOpacity
              style={styles.profileContainer}
              onPress={() => navigation.navigate('')}>
              <View style={styles.profileTextRow1}>
                <Text style={styles.ownerName}>Current Plan</Text>
                <Image
                  source={require('../../../assets/rightarrow.png')}
                  style={styles.arrowImage}
                />
              </View>
              <View style={styles.descriptionContainer}>
                <Text style={styles.description}>
                  View details of your active subscription, including features
                  and limits.
                </Text>
              </View>
            </TouchableOpacity>

            <View style={styles.lineelement}></View>

            <TouchableOpacity
              style={styles.profileContainer}
              onPress={() => navigation.navigate('')}>
              <View style={styles.profileTextRow}>
                <Text style={styles.ownerName}>Manage Subscription</Text>
                <Image
                  source={require('../../../assets/rightarrow.png')}
                  style={styles.arrowImage}
                />
              </View>
              <View style={styles.descriptionContainer}>
                <Text style={styles.description}>
                  Upgrade, downgrade, or modify your subscription plan.
                </Text>
              </View>
            </TouchableOpacity>

            <View style={styles.lineelement}></View>

            <TouchableOpacity
              style={styles.profileContainer}
              onPress={() => navigation.navigate('')}>
              <View style={styles.profileTextRow}>
                <Text style={styles.ownerName}>Payment Method</Text>
                <Image
                  source={require('../../../assets/rightarrow.png')}
                  style={styles.arrowImage}
                />
              </View>
              <View style={styles.descriptionContainer}>
                <Text style={styles.description}>
                  Add, update, or remove your saved payment methods.
                </Text>
              </View>
            </TouchableOpacity>

            <View style={styles.lineelement}></View>

            <TouchableOpacity
              style={styles.profileContainer}
              onPress={() => navigation.navigate('')}>
              <View style={styles.profileTextRow}>
                <Text style={styles.ownerName}>Billing History</Text>
                <Image
                  source={require('../../../assets/rightarrow.png')}
                  style={styles.arrowImage}
                />
              </View>
              <View style={styles.descriptionContainer}>
                <Text style={styles.description}>
                  Access a record of past payments and transactions.
                </Text>
              </View>
            </TouchableOpacity>

            <View style={styles.lineelement}></View>

            <TouchableOpacity
              style={styles.profileContainer}
              onPress={() => navigation.navigate('')}>
              <View style={styles.profileTextRow}>
                <Text style={styles.ownerName}>Invoice & Receipts</Text>
                <Image
                  source={require('../../../assets/rightarrow.png')}
                  style={styles.arrowImage}
                />
              </View>
              <View style={styles.descriptionContainer}>
                <Text style={styles.description}>
                  Download invoices and receipts for completed payments.
                </Text>
              </View>
            </TouchableOpacity>

            <View style={styles.lineelement}></View>

            <TouchableOpacity
              onPress={() => setModalVisible(true)}
              style={{marginTop: 20}}>
              <View style={styles.profileTextRow}>
                <Text style={styles.ownerName}>Cancel Subscription</Text>
                <Image
                  source={require('../../../assets/rightarrow.png')}
                  style={styles.arrowImage}
                />
              </View>
              <View style={styles.descriptionContainer}>
                <Text style={styles.description}>
                  Cancel your current plan based on the service policy.
                </Text>
              </View>
            </TouchableOpacity>

            <View style={styles.lineelement}></View>

            <View style={styles.profileContainer}>
              <View style={styles.profileTextRow}>
                <Text style={styles.ownerName}>Renewal Subscription</Text>
                <SwitchComponent
                  value={switchState}
                  onValueChange={setSwitchState}
                  selectedOption={selectedOption}
                  setSelectedOption={setSelectedOption}
                  modalVisible={modalVisible}
                  setModalVisible={setModalVisible}
                  loadingModalVisible={loadingModalVisible}
                />
              </View>
              <View style={styles.descriptionContainer}>
                <Text style={styles.description}>
                  Enable or disable auto-renewal for your subscription.
                </Text>
              </View>
            </View>
          </ScrollView>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  modalDivider: {
    width: wp('79%'),
    height: 1,
    backgroundColor: '#fff',
    marginTop: wp('3%'),
    opacity: 0.3,
    marginLeft: -wp('5%'),
  },
  optionContainer: {
    borderWidth: 1,
    borderColor: '#EBEBF54D',
    borderRadius: 12,
    padding: 10,
    marginVertical: 5,
  },
  modalDivider1: {
    width: wp('75%'),
    height: 1,
    backgroundColor: '#fff',
    marginTop: wp('10%'),
    opacity: 0.3,
  },
  radioButtonRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  descriptionInput: {
    marginTop: hp('2%'),
    borderWidth: 1,
    borderColor: '#7676803D',
    borderRadius: 5,
    padding: 8,
    fontSize: 14,
    height: hp('8%'),
    backgroundColor: 'rgba(118, 118, 128, 0.24)',
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#2DB56A',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#2DB56A',
  },
  radioText: {fontSize: 16, color: '#fff'},
  buttonText: {color: 'white', fontSize: 16, textAlign: 'center'},
  openButton: {padding: 10, backgroundColor: 'green', borderRadius: 5},
  loadingModalContainer: {
    width: wp('60%'),
    height: hp('20%'),
    backgroundColor: '#1E1E1EBF',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },

  dotContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  },

  dot: {
    width: 10,
    height: 10,
    backgroundColor: '#fff',
    borderRadius: 5,
    marginHorizontal: 5,
    animation: 'dotBlink 1.5s infinite', // Optional animation
  },
  cancelButton: {
    top: hp('2.5%'),
  },
  continueButton: {
    top: hp('2.5%'),
  },
  verticalDivider: {
    width: 1,
    backgroundColor: '#fff',
    opacity: 0.3,
    height: hp('6.7%'),
    top: hp('0.1%'),
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
  },
  newButton: {
    marginTop: 20,
    padding: 10,
    backgroundColor: '#2DB56A', // This sets the button color
    borderWidth: 1,
    borderColor: '#2DB56A',
    borderWidth: 1,
    borderRadius: 5,
    width: '40%',
  },
  closeButton: {
    marginTop: 20,
    padding: 10,
    borderColor: '#FF453A',
    borderWidth: 1,
    borderRadius: 5,
    width: '40%',
    alignItems: 'center', // Centers content horizontally
    justifyContent: 'center', // Centers content vertically
  },
  newButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    alignItems: 'center', // Centers content horizontally
    justifyContent: 'center',
    textAlign: 'center', // Centers content vertically
  },
  modalContainer3: {
    position: 'absolute', // Makes it float over other content
    bottom: 0, // Positions it at the bottom of the screen
    left: 0,
    right: 0,
    width: wp('99%'),
    height: hp('69%'),
    backgroundColor: 'rgba(28, 28, 30, 1)',
    padding: 20,
    borderRadius: 10,
    borderWidth: 1,
    alignSelf: 'center', // Ensures it's centered if width is not 100%
  },
  modalContainer: {
    width: wp('80%'),
    height: hp('25%'),
    backgroundColor: '#1E1E1EBF',
    padding: 20,
    borderRadius: 10,
    borderWidth: 1,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)', // Darker black overlay
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  modalContainer1: {
    width: wp('75%'),
    height: hp('25%'),
    backgroundColor: '#1E1E1EBF',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    // borderColor: '#fff',
  },
  redIndicator: {
    width: wp('15%'),
    height: hp('1%'),
    backgroundColor: '#EBEBF54D',
    borderRadius: 10,
    alignSelf: 'center',
    bottom: hp('1.5%'),
    marginBottom: hp('0.4%'),
  },
  modalTitle: {
    fontSize: hp('2.15%'),
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
  },
  modalsubtitle: {
    fontSize: hp('2%'),
    fontWeight: '600',
    color: '#fff',
    // textAlign: 'center',
    marginTop: hp('2%'),
  },
  modalMessage: {
    fontSize: hp('1.6%'),
    color: '#fff',
    textAlign: 'center',
    marginTop: 10,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  button: {
    flex: 1,
    padding: 12,
    alignItems: 'center',
    borderRadius: 5,
    marginHorizontal: 5,
  },
  cancelText: {
    color: '#fff',
    fontSize: hp('2%'),
    fontWeight: '400',
    bottom: hp('2%'),
  },
  continueText: {
    color: '#fff',
    fontSize: hp('2%'),
    fontWeight: '600',
    color: '#2DB56A',
    bottom: hp('2%'),
  },
  doneText: {
    fontSize: hp('2%'),
    fontWeight: '600',
    color: '#2DB56A', // Keep only this color
    zIndex: 100,
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bigHeading: {color: 'white', fontSize: 18, fontWeight: 'bold'},
  description: {color: '#EBEBF599', fontSize: 14, marginTop: 5},
  lineelement: {height: 1, backgroundColor: '#545458A6', marginVertical: 10},
  thumb: {
    position: 'absolute',
    top: 1.6,
    backgroundColor: '#fff',
    alignSelf: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: hp('5%'),
  },
  securityImage: {
    width: 24,
    height: 24,
    tintColor: 'white',
  },
  headerText: {
    color: '#FFF',
    fontSize: hp('2.5%'),
    fontWeight: '600',
    marginLeft: wp('3%'),
  },
  profileContainer: {
    marginTop: hp('1.5%'),
    marginBottom: hp('1%'),
  },
  profileTextRow1: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: wp('7%'),
  },
  profileTextRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  lineelement: {
    width: wp('95%'),
    height: hp('0.2%'),
    marginTop: hp('2%'),
    backgroundColor: '#545458A6',
    right: wp('2%'),
  },
  ownerName: {
    color: '#fff',
    fontSize: hp('2%'),
    fontWeight: '400',
    marginRight: wp('2%'),
  },
  arrowImage: {
    width: hp('1.7%'),
    height: hp('1.7%'),
    resizeMode: 'contain',
    tintColor: '#EBEBF580',
  },
  descriptionContainer: {
    marginTop: hp('1%'),
  },
  description: {
    fontSize: hp('1.8%'),
    color: '#EBEBF599',
    fontWeight: '400',
  },
  redBorderContainer: {
    borderWidth: 1,
    borderColor: '#EBEBF54D',
    padding: 15,
    marginTop: hp('1.8%'),
    borderRadius: 8,
  },
  redHeading: {
    fontSize: hp('2%'),
    color: '#FFFFFF',
    fontWeight: '500',
  },
  redHeading1: {
    fontSize: hp('2%'),
    color: '#EBEBF599',
    fontWeight: '500',
  },
  redDescription: {
    fontSize: hp('1.7%'),
    color: '#EBEBF5',
    marginTop: hp('1%'),
    fontWeight: '400',
  },
  redDescription1: {
    fontSize: hp('1.8%'),
    color: '#EBEBF599',
    marginTop: hp('1%'),
    fontWeight: '400',
  },
});

export default SubscriptionAndBillingScreen;
