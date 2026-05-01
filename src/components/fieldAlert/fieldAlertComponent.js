import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import TextInputSimple from '../elements/textinputSimpleComponent';
import ButtonComponent from '../elements/buttonComponent';
import HighlightedButtonComponent from '../elements/highlightedButton';
import Modal from 'react-native-modal';
import SpinnerComponent from '../elements/spinnerComponent';
import UserService from '../../server/userServices';
import {TextInput} from 'react-native-paper';
import DropdownAlertComponent from '../elements/dropdownforAlerttype';
import GetLocation from 'react-native-get-location';
import {Dropdown} from 'react-native-element-dropdown';
import ViewMapScreen from '../../screens/viewMapScreen';
import LocationAlertModal from '../elements/locationAlert';
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
import FloatingButton from '../elements/floatingButtonComponent';
import PicturesSelectionFieldAlert from './picturesSelectionFieldAlert';
import CustomAlertThreed from '../elements/curtomAlert3dView';
const FieldAlert = ({
  onRequestClose,
  selectedFarmid,
  showFloatingButton,
  moveOnTop,
}) => {
  const [imageUri, setImageUri] = useState(null);
  const [imageUritwo, setImageUritwo] = useState(null);
  const [imageUrithree, setImageUrithree] = useState(null);
  const [isPickerModalVisibleNew, setPickerModalVisibleNew] = useState(false);
  const [isPressedCancel, setIsPressedCancel] = useState(false);
  const [location, setLocation] = useState(null);
  const [titleInput, setTitleInput] = useState('');
  const [descriptionInput, setDescriptionInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [showAlertSave, setShowAlertSave] = useState(false);
  const [imageFullViewone, setImageFullViewOne] = useState(false);
  const [imageFullViewtwo, setImageFullViewTwo] = useState(false);
  const [imageFullViewthree, setImageFullViewThree] = useState(false);
  const [alertType, setAlertType] = useState(null);
  const [isAlertFocus, setIsAlertFocus] = useState(false);
  const [isPinLocation, setIsPinLocation] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [alertTypeNew, setAlertTypeNew] = useState(null);
  const [priority, setPriority] = useState(null);
  const [isExpiry, setIsExpiry] = useState(null);
  const [showFieldAlert, setShowFieldAlert] = useState(false);
  const detectLocation = () => {
    GetLocation.getCurrentPosition({
      enableHighAccuracy: true,
      timeout: 15000,
    })
      .then(location => {
        setLocation({
          latitude: location.latitude,
          longitude: location.longitude,
        });
      })
      .catch(error => {});
  };
  const alertTypes = [
    {label: '06,02,2024', value: '1'},
    {label: '06,02,2024', value: '2'},
    {label: '06,02,2024', value: '3'},
  ];
  const handlePressCancelIn = () => {
    setIsPressedCancel(true);
  };

  const handlePressCancelOut = () => {
    setIsPressedCancel(false);
  };

  const handleTitleInput = e => {
    setTitleInput(e);
  };
  const handleDescriptionInput = text => {
    setDescriptionInput(text);
  };

  const handleFieldAlertSave = async () => {
    if (
      selectedFarmid !== null &&
      titleInput !== null &&
      descriptionInput !== null &&
      location !== null
    ) {
      try {
        setLoading(true);
        const formData = new FormData();
        formData.append('farmId', selectedFarmid);
        let cleanedTitle = titleInput;
        if (cleanedTitle.length > 8) {
          cleanedTitle = '' + cleanedTitle.substring(8);
        } else {
          cleanedTitle = '';
        }
        formData.append('title', titleInput);
        let cleanedDescription = descriptionInput;
        if (cleanedDescription.length > 14) {
          cleanedDescription = '' + cleanedDescription.substring(14);
        } else {
          cleanedDescription = '';
        }
        formData.append('description', descriptionInput);
        const formattedLocation = JSON.stringify([
          {lat: location.latitude, lng: location.longitude},
        ]);
        formData.append('location', formattedLocation);
        formData.append('alertType', alertTypeNew);
        formData.append('priority', priority);
        formData.append('alertExpiryTime', isExpiry);
        const getFileFromUri = async uri => {
          const response = await fetch(uri);
          const blob = await response.blob();
          const filename = uri.split('/').pop();
          return {
            uri,
            type: blob.type,
            name: filename,
          };
        };
        const imageUris = [imageUri, imageUritwo, imageUrithree];
        for (let i = 0; i < imageUris.length; i++) {
          const uri = imageUris[i];
          if (uri) {
            const imageFile = await getFileFromUri(uri);
            formData.append('attachments', imageFile);
          }
        }
        const res = await UserService.updateFieldalert(formData);
        setShowAlertSave(true);
        setTimeout(() => {
          setShowAlertSave(false);
        }, 4000);
        setLoading(false);
      } catch (error) {
        setLoading(false);
        setShowAlert(true);
      }
    } else {
      setShowAlert(true);
    }
  };

  const handleSetLocation = () => {
    setModalVisible(false);
  };

  const handleClose = () => {
    setModalVisible(false);
  };

  const handleNavigateToMap = () => {
    setPickerModalVisibleNew(true);
  };
  return (
    <>
      {showFloatingButton && (
        <FloatingButton
          onPress={() => setShowFieldAlert(!showFieldAlert)}
          moveOnTop={moveOnTop}
        />
      )}
      <Modal
        animationType="slide"
        transparent={true}
        backdropOpacity={0.5}
        visible={showFieldAlert}
        style={{alignSelf: 'center'}}
        onRequestClose={() => {
          onRequestClose();
          setImageUri(null);
          setImageUritwo(null);
          setImageUrithree(null);
          setDescriptionInput('');
        }}>
        <View
          style={[
            styles.Contaniner,
            {
              height: windowHeight / 1.04,
              shadowOffset: {
                width: 2,
                height: 2,
              },
              backgroundColor: '#1c1c1e',
              shadowOpacity: 0.8,
              shadowRadius: 3,
              elevation: 6,
              shadowColor: 'rgba(130, 184, 145, 1)',
            },
          ]}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.uperLine}></View>
            <DropdownAlertComponent
              AlertType={e => setAlertTypeNew(e)}
              Priority={e => setPriority(e)}
            />

            <Text style={styles.titleText}>Title</Text>
            <View style={styles.descriptionText}>
              <TextInputSimple
                height={hp('4.9%')}
                width={windowWidth / 1.07}
                textAlign={'left'}
                marginLeft={wp('1%')}
                marginTop={hp('0.3%')}
                fontSize={hp('1.9%')}
                fontWeight={'400'}
                placeholder={'Title'}
                multiline
                numberOfLines={4}
                paddingHorizontal={wp('2%')}
                placeholderColor={'#EBEBF599'}
                color={'#EBEBF599'}
                onChangeText={handleTitleInput}
                value={titleInput}
              />
            </View>
            <Text style={[styles.titleText, {marginTop: hp('2%')}]}>
              Description
            </Text>
            <View style={styles.descriptionView}>
              <View style={{marginTop: -hp('1%')}}>
                <TextInput
                  placeholder={'Description'}
                  onChangeText={handleDescriptionInput}
                  value={descriptionInput}
                  multiline={true}
                  numberOfLines={8}
                  textColor={'#EBEBF599'}
                  backgroundColor={'#fff'}
                  placeholderTextColor={'#EBEBF599'}
                  underlineColor="#EBEBF599"
                  selectionColor="#EBEBF599"
                  cursorColor="EBEBF599"
                  outlineColor="EBEBF599"
                  underlineColorAndroid={'#EBEBF599'}
                  activeUnderlineColor="#EBEBF599"
                  contentStyle={[styles.textInput]}
                />
              </View>
            </View>

            <PicturesSelectionFieldAlert
              ImageUri={setImageUri}
              ImageUriTwo={setImageUritwo}
              ImageUriThree={setImageUrithree}
            />

            {imageFullViewone && imageUri && (
              <View style={{position: 'absolute', alignSelf: 'center'}}>
                <TouchableOpacity
                  style={{
                    position: 'absolute',
                    zIndex: 300,
                    marginTop: hp('7.5%'),
                    right: 20,
                    width: 1,
                    height: 2,
                    padding: 7,
                  }}
                  onPress={() => setImageFullViewOne(false)}>
                  <Image
                    style={{
                      height: 18,
                      width: 18,
                    }}
                    source={require('../../../assets/closeicon.png')}
                  />
                </TouchableOpacity>
                <Image
                  style={{
                    height: hp('45%'),
                    width: wp('90%'),
                    zIndex: 100,
                    // position: 'absolute',
                    // alignSelf: 'center',
                    marginTop: hp('7%'),
                    borderRadius: 10,
                  }}
                  source={{uri: imageUri}}
                />
              </View>
            )}
            {imageFullViewtwo && imageUritwo && (
              <View style={{position: 'absolute', alignSelf: 'center'}}>
                <TouchableOpacity
                  style={{
                    position: 'absolute',
                    zIndex: 300,
                    marginTop: hp('7.5%'),
                    right: 20,
                    width: 1,
                    height: 2,
                    padding: 7,
                  }}
                  onPress={() => setImageFullViewTwo(false)}>
                  <Image
                    style={{
                      height: 18,
                      width: 18,
                    }}
                    source={require('../../../assets/closeicon.png')}
                  />
                </TouchableOpacity>
                <Image
                  style={{
                    height: hp('45%'),
                    width: wp('90%'),
                    zIndex: 100,
                    marginTop: hp('7%'),
                    borderRadius: 10,
                  }}
                  source={{uri: imageUritwo}}
                />
              </View>
            )}
            {imageFullViewthree && imageUrithree && (
              <View style={{position: 'absolute', alignSelf: 'center'}}>
                <TouchableOpacity
                  style={{
                    position: 'absolute',
                    zIndex: 300,
                    marginTop: hp('7.5%'),
                    right: 20,
                    width: 1,
                    height: 2,
                    padding: 7,
                  }}
                  onPress={() => setImageFullViewThree(false)}>
                  <Image
                    style={{
                      height: 18,
                      width: 18,
                    }}
                    source={require('../../../assets/closeicon.png')}
                  />
                </TouchableOpacity>
                <Image
                  style={{
                    height: hp('45%'),
                    width: wp('90%'),
                    zIndex: 100,
                    marginTop: hp('7%'),
                    borderRadius: 10,
                  }}
                  source={{uri: imageUrithree}}
                />
              </View>
            )}
            <Text style={[styles.titleText, {marginTop: hp('2%')}]}>
              Location
            </Text>

            <View style={styles.AddlocationVIew}>
              {!isPinLocation ? (
                <>
                  <TouchableOpacity onPress={handleNavigateToMap}>
                    <View>
                      <Image
                        style={[styles.locationIcon, {marginTop: hp('1.2%')}]}
                        source={require('../../../assets/addlocation-icon.png')}
                      />
                    </View>
                  </TouchableOpacity>
                  <ButtonComponent
                    onPress={handleNavigateToMap}
                    borderRadius={8}
                    height={hp('12.4%')}
                    width={windowWidth / 1.12}
                    Buttontitle={'Select a point on the map'}
                    color={'#EBEBF599'}
                    fontSize={hp('1.9%')}
                    fontWeight={'600'}
                    textAlign={'center'}
                    justifyContent={'center'}
                    padding={6}
                    marginTop={hp('1.6%')}
                  />
                </>
              ) : (
                <>
                  <Image
                    style={styles.baseMap}
                    source={require('../../../assets/basemap-icon.png')}
                  />
                  <TouchableOpacity
                    onPress={() => {
                      setIsPinLocation(false);
                      setLocation(null);
                    }}
                    style={{
                      position: 'absolute',
                      height: hp('4%'),
                      width: wp('7%'),
                      zIndex: 100,
                      right: 1,
                      marginTop: hp('0.5%'),
                    }}>
                    <Image
                      source={require('../../../assets/new-cross-icon.png')}
                      style={{
                        height: 20,
                        width: 20,
                        zIndex: 100,
                      }}
                    />
                  </TouchableOpacity>
                </>
              )}
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: hp('4.3%'),
              }}>
              <View style={{flexDirection: 'column'}}>
                <Text style={styles.titleText}>Latitude*</Text>
                <View style={styles.descriptionTextLat}>
                  <TextInputSimple
                    height={hp('4.9%')}
                    width={windowWidth / 2.4}
                    textAlign={'left'}
                    marginLeft={wp('1%')}
                    marginTop={hp('0.3%')}
                    fontSize={hp('1.9%')}
                    fontWeight={'400'}
                    multiline
                    numberOfLines={4}
                    placeholder={'00.0000'}
                    paddingHorizontal={wp('2%')}
                    color={'#EBEBF599'}
                    placeholderColor={'#EBEBF599'}
                  />
                </View>
              </View>
              <View style={{flexDirection: 'column'}}>
                <Text style={styles.titleText}>Longitude*</Text>
                <View style={styles.descriptionTextLat}>
                  <TextInputSimple
                    height={hp('4.9%')}
                    width={windowWidth / 2.4}
                    textAlign={'left'}
                    marginLeft={wp('1%')}
                    marginTop={hp('0.3%')}
                    fontSize={hp('1.9%')}
                    fontWeight={'400'}
                    multiline
                    numberOfLines={4}
                    placeholder={'00.0000'}
                    paddingHorizontal={wp('2%')}
                    color={'#EBEBF599'}
                    placeholderColor={'#EBEBF599'}
                  />
                </View>
              </View>
            </View>

            <View style={[styles.AddlocationVIew, {height: hp('6%')}]}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignSelf: 'center',
                }}>
                <TouchableOpacity onPress={handleNavigateToMap}>
                  <View>
                    <Image
                      style={[
                        styles.locationIcon,
                        {left: wp('20%'), alignSelf: 'center', top: 3},
                      ]}
                      source={require('../../../assets/select-map.png')}
                    />
                  </View>
                </TouchableOpacity>
                <ButtonComponent
                  onPress={handleNavigateToMap}
                  borderRadius={8}
                  width={windowWidth / 1.12}
                  Buttontitle={'Select on Map'}
                  color={'#fff'}
                  fontSize={hp('2%')}
                  fontWeight={'700'}
                  textAlign={'center'}
                  justifyContent={'center'}
                  marginRight={-wp('8%')}
                  padding={6}
                  marginTop={hp('0.6%')}
                />
              </View>
            </View>

            <View
              style={[
                styles.AddlocationVIew,
                {height: hp('6%'), opacity: location ? 0.6 : 1},
              ]}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignSelf: 'center',
                }}>
                <ButtonComponent
                  borderRadius={8}
                  onPress={detectLocation}
                  width={windowWidth / 1.12}
                  Buttontitle={'Detect Current Location (GPS)'}
                  color={'#fff'}
                  fontSize={hp('2%')}
                  fontWeight={'700'}
                  textAlign={'center'}
                  justifyContent={'center'}
                  marginRight={-wp('10%')}
                  padding={6}
                  marginTop={hp('0.6%')}
                  flexDirection={'row'}
                  icon={require('../../../assets/select-gps.png')}
                  disabled={location ? true : false}
                />
              </View>
            </View>
            <View style={styles.dropdownContainer}>
              <Text style={styles.label}>Alert Expiry Time</Text>
              <Dropdown
                style={styles.dropdown}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                iconStyle={styles.iconStyle}
                data={alertTypes}
                labelField="label"
                valueField="value"
                placeholder="How long should this alert remain active?"
                value={alertType}
                onFocus={() => setIsAlertFocus(true)}
                onBlur={() => setIsAlertFocus(false)}
                onChange={item => {
                  setAlertType(item.value);
                  setIsAlertFocus(false);
                  setIsExpiry(item.label);
                }}
                renderRightIcon={() => (
                  <Image
                    style={styles.renderIcon}
                    source={
                      isAlertFocus
                        ? require('../../../assets/up-arrow.png')
                        : require('../../../assets/bottomarrow.png')
                    }
                  />
                )}
              />
            </View>

            <View style={styles.BottomButtonView}>
              <HighlightedButtonComponent
                onPressIn={handlePressCancelIn}
                onPressOut={handlePressCancelOut}
                onPress={() => {
                  setShowFieldAlert(!showFieldAlert);
                  setImageUri(null);
                  setImageUritwo(null);
                  setImageUrithree(null);
                  setDescriptionInput('');
                  setTitleInput('');
                  setImageFullViewOne(false);
                  setImageFullViewTwo(false);
                  setImageFullViewThree(false);
                }}
                backgroundColor={'transparent'}
                borderRadius={6}
                borderColor={isPressedCancel ? 'transparent' : '#FF453A'}
                borderWidth={1}
                height={hp('5%')}
                width={wp('43%')}
                Buttontitle={'Cancel'}
                color={isPressedCancel ? '#fff' : '#E43939'}
                fontSize={hp('2.2%')}
                fontWeight={'600'}
                textAlign={'center'}
                justifyContent={'center'}
                marginRight={wp('1%')}
              />

              <ButtonComponent
                onPress={handleFieldAlertSave}
                backgroundColor={'#2DB56A'}
                borderRadius={6}
                borderColor={'#2DB56A'}
                borderWidth={0.6}
                height={hp('5%')}
                width={wp('43%')}
                Buttontitle={'Save Alert'}
                color={'#000000'}
                fontSize={hp('2.2%')}
                fontWeight={'600'}
                textAlign={'center'}
                justifyContent={'center'}
                marginLeft={wp('1%')}
              />
            </View>
            <View style={{height: hp('1.5%')}}></View>
          </ScrollView>
        </View>

        <SpinnerComponent loading={loading} />
        <CustomAlertThreed
          visible={showAlertSave}
          title="Save Alert"
          message={'Your alert has been successfully \n uploaded.'}
          onClose={() => setShowAlertSave(false)}
        />
        <CustomAlertThreed
          visible={showAlert}
          title="Upload Failed"
          message={'Your alert could not be uploaded \n Please try again.'}
          onClose={() => setShowAlert(false)}
        />
      </Modal>

      <ViewMapScreen
        isPickerModalVisible={isPickerModalVisibleNew}
        setPickerModalVisible={setPickerModalVisibleNew}
        setPinLocationVewNew={e => setIsPinLocation(e)}
        PinLocation={e => {
          setLocation(e);
        }}
      />
      <LocationAlertModal
        visible={modalVisible}
        onSetLocation={handleSetLocation}
        onClose={handleClose}
      />
    </>
  );
};

const styles = StyleSheet.create({
  Contaniner: {
    backgroundColor: '#fff',
    width: windowWidth,
    borderRadius: 15,
    zIndex: 5,
    overflow: 'hidden',
    alignSelf: 'center',
    paddingVertical: hp('1.9%'),
    paddingHorizontal: wp('3.9%'),
  },
  descriptionText: {
    marginTop: hp('1.7%'),
    backgroundColor: '#fff',
    borderRadius: 8,
    backgroundColor: '#323236',
    height: hp('5%'),
    width: windowWidth / 1.07,
    alignSelf: 'center',
  },
  descriptionTextLat: {
    marginTop: hp('1.7%'),
    backgroundColor: '#fff',
    borderRadius: 8,
    backgroundColor: '#323236',
    height: hp('5%'),
    width: windowWidth / 2.4,
  },
  descriptionView: {
    marginTop: hp('1.7%'),
    backgroundColor: '#323236',
    borderRadius: 8,
    height: hp('8%'),
    width: windowWidth / 1.07,
    alignSelf: 'center',
    overflow: 'hidden',
  },
  locationIcon: {
    height: hp('3.3'),
    width: hp('3.3'),
    position: 'absolute',
    resizeMode: 'contain',
    marginTop: hp('0.7'),
    alignSelf: 'center',
    justifyContent: 'center',
  },
  AddlocationVIew: {
    marginTop: hp('2.1%'),
    backgroundColor: '#323236',
    borderRadius: 8,
    height: hp('9.8%'),
    width: windowWidth / 1.07,
    alignSelf: 'center',
    overflow: 'hidden',
  },
  baseMap: {
    borderRadius: 8,
    height: hp('9.8%'),
    width: windowWidth / 1.04,
    alignSelf: 'center',
  },
  BottomButtonView: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: hp('2.1%'),
  },
  titleText: {
    fontSize: hp('2%'),
    fontWeight: '600',
    color: '#fff',
    fontStyle: 'normal',
    fontFamily: 'Roboto-Medium',
    marginLeft: 6,
  },
  textInput: {
    height: hp('12.7%'),
    justifyContent: 'flex-start',
    textAlignVertical: 'top',
    textAlign: 'justify',
    backgroundColor: '#323236',
    fontSize: hp('1.9%'),
    fontFamily: 'Roboto-Medium',
    fontWeight: '600',
    fontStyle: 'normal',
    width: windowWidth / 1.06,
  },
  uperLine: {
    height: 4,
    width: 35,
    backgroundColor: '#EBEBF54D',
    borderRadius: 10,
    alignSelf: 'center',
  },
  dropdownContainer: {
    width: wp('98%'),
    flexDirection: 'column',
    alignSelf: 'center',
    justifyContent: 'center',
  },
  label: {
    color: '#ffffff',
    fontSize: hp('2%'),
    fontWeight: '600',
    fontStyle: 'normal',
    fontFamily: 'Roboto-Medium',
    marginBottom: 8,
    marginTop: hp('1.7%'),
    left: 16,
  },
  dropdown: {
    height: hp('6%'),
    borderRadius: 8,
    backgroundColor: '#323236',
    paddingHorizontal: 12,
    marginHorizontal: 12,
  },
  placeholderStyle: {
    color: '#EBEBF599',
    fontSize: 14,
  },
  selectedTextStyle: {
    color: '#ffffff',
    fontSize: 14,
  },
  iconStyle: {
    marginRight: 10,
  },
  renderIcon: {
    height: 16,
    width: 16,
  },
});
export default FieldAlert;
