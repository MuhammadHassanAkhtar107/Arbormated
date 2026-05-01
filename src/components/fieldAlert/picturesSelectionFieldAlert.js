import React, {useState} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import ImagePicker from 'react-native-image-crop-picker';
import {launchImageLibrary} from 'react-native-image-picker';
import Modal from 'react-native-modal';
import {request, PERMISSIONS, RESULTS} from 'react-native-permissions';
import LinearGradient from 'react-native-linear-gradient';
const PicturesSelectionFieldAlert = ({
  ImageUri,
  ImageUriTwo,
  ImageUriThree,
}) => {
  const [imageUri, setImageUri] = useState(null);
  const [imageUritwo, setImageUritwo] = useState(null);
  const [imageUrithree, setImageUrithree] = useState(null);
  const [imageIndex, setImageIndex] = useState(null);
  const [ImageWidth, setImageWidth] = useState(wp('27%'));
  const [isPickerModalVisible, setPickerModalVisible] = useState(false);
  const OpencameraAndGalery = imageIndex => {
    setPickerModalVisible(true);
    setImageIndex(imageIndex);
  };
  const openCamera = async () => {
    const hasPermission = await requestCameraPermission();
    if (!hasPermission) {
      Alert.alert(
        'Permission denied',
        'Camera permission is required to take photos.',
      );
      setPickerModalVisible(false);
      return;
    }
    try {
      const image = await ImagePicker.openCamera({
        cropping: true,
        compressImageQuality: 0.5,
        cropperCircleOverlay: false,
        height: hp('55%'),
        width: hp('45%'),
        mediaType: 'photo',
      });
      if (image) {
        if (imageIndex === '1') {
          setImageUri(image.path);
          ImageUri(image.path);
        } else if (imageIndex === '2') {
          setImageUritwo(image.path);
          ImageUriTwo(image.path);
        } else if (imageIndex === '3') {
          setImageUrithree(image.path);
          ImageUriThree(image.path);
        }
      } else {
      }
    } catch (error) {
    } finally {
      setPickerModalVisible(false);
    }
  };
  const openGalleryAlternative = async () => {
    const hasPermission = await requestGalleryPermission();
    if (!hasPermission) {
      Alert.alert(
        'Permission denied',
        'Gallery permission is required to select photos.',
      );
      return;
    }
    const options = {
      mediaType: 'photo',
      includeBase64: false,
      maxHeight: hp('55%'),
      maxWidth: hp('45%'),
    };
    launchImageLibrary(options, response => {
      if (response.didCancel) {
        setPickerModalVisible(false);
      } else if (response.errorCode) {
      } else {
        const source = {uri: response.assets[0].uri};
        if (imageIndex === '1') {
          setImageUri(source.uri);
          ImageUri(source.uri);
        } else if (imageIndex === '2') {
          setImageUritwo(source.uri);
          ImageUriTwo(source.uri);
        } else if (imageIndex === '3') {
          setImageUrithree(source.uri);
          ImageUriThree(source.uri);
        }
        setPickerModalVisible(false);
      }
    });
  };
  const requestGalleryPermission = async () => {
    if (Platform.OS === 'android') {
      const result = await request(PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE);
      return result === RESULTS.GRANTED;
    } else if (Platform.OS === 'ios') {
      const result = await request(PERMISSIONS.IOS.PHOTO_LIBRARY);
      return result === RESULTS.GRANTED;
    }
    return false;
  };
  const requestCameraPermission = async () => {
    if (Platform.OS === 'android') {
      const result = await request(PERMISSIONS.ANDROID.CAMERA);
      return result === RESULTS.GRANTED;
    } else if (Platform.OS === 'ios') {
      const result = await request(PERMISSIONS.IOS.CAMERA);
      return result === RESULTS.GRANTED;
    }
    return false;
  };
  return (
    <>
      <View style={styles.ImageContainer}>
        <Text style={[styles.titleText, {marginTop: hp('0.2%')}]}>
          Pictures
        </Text>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: hp('1%'),
          }}>
          <TouchableOpacity
            onPress={() => OpencameraAndGalery('1')}
            style={styles.ImageView}>
            {imageUri && (
              <TouchableOpacity
                onPress={() => setImageUri(null)}
                style={{
                  position: 'absolute',
                  height: hp('4%'),
                  width: wp('7%'),
                  zIndex: 20,
                  right: -9,
                  marginTop: -hp('1%'),
                }}>
                <Image
                  source={require('../../../assets/new-cross-icon.png')}
                  style={{
                    height: 20,
                    width: 20,
                  }}
                />
              </TouchableOpacity>
            )}
            {imageUri ? (
              <Image
                style={[styles.pickerImagestyle, {width: ImageWidth}]}
                source={{uri: imageUri}}
              />
            ) : (
              <View style={[styles.pickerImagestyle, {width: ImageWidth}]} />
            )}
            {imageUri === null && (
              <>
                <Image
                  style={styles.CameraIcon}
                  source={require('../../../assets/camera-iner.png')}
                />
              </>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => OpencameraAndGalery('2')}
            style={styles.ImageView}>
            {imageUritwo && (
              <TouchableOpacity
                onPress={() => setImageUritwo(null)}
                style={{
                  position: 'absolute',
                  height: hp('4%'),
                  width: wp('7%'),
                  zIndex: 20,
                  right: -9,
                  marginTop: -hp('1%'),
                }}>
                <Image
                  source={require('../../../assets/new-cross-icon.png')}
                  style={{
                    height: 20,
                    width: 20,
                  }}
                />
              </TouchableOpacity>
            )}
            {imageUritwo ? (
              <Image
                style={[styles.pickerImagestyle, {width: ImageWidth}]}
                source={{uri: imageUritwo}}
              />
            ) : (
              <View style={[styles.pickerImagestyle, {width: ImageWidth}]} />
            )}
            {imageUritwo === null && (
              <>
                <Image
                  style={styles.CameraIcon}
                  source={require('../../../assets/camera-iner.png')}
                />
              </>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => OpencameraAndGalery('3')}
            style={styles.ImageView}>
            {imageUrithree && (
              <TouchableOpacity
                onPress={() => setImageUrithree(null)}
                style={{
                  position: 'absolute',
                  height: hp('4%'),
                  width: wp('7%'),
                  zIndex: 20,
                  right: -9,
                  marginTop: -hp('1%'),
                }}>
                <Image
                  source={require('../../../assets/new-cross-icon.png')}
                  style={{
                    height: 20,
                    width: 20,
                  }}
                />
              </TouchableOpacity>
            )}
            {imageUrithree ? (
              <Image
                style={[styles.pickerImagestyle, {width: ImageWidth}]}
                source={{uri: imageUrithree}}
              />
            ) : (
              <View style={[styles.pickerImagestyle, {width: ImageWidth}]} />
            )}
            {imageUrithree === null && (
              <>
                <Image
                  style={styles.CameraIcon}
                  source={require('../../../assets/camera-iner.png')}
                />
              </>
            )}
          </TouchableOpacity>
        </View>
      </View>
      <Modal
        isVisible={isPickerModalVisible}
        backdropColor="#000"
        backdropOpacity={1}
        style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}
        onRequestClose={() => setPickerModalVisible(false)}>
        <LinearGradient
          colors={['#1c1c1e', '#1c1c1e']}
          style={styles.pickerModal}>
          <TouchableOpacity
            style={styles.crossView}
            onPress={() => setPickerModalVisible(false)}>
            <Image
              style={styles.crossIcon}
              source={require('../../../assets/new-back-arrow.png')}
            />
          </TouchableOpacity>

          <View
            style={[
              styles.uperLine,
              {top: hp('1.5%'), position: 'absolute', alignSelf: 'center'},
            ]}></View>
          <Text
            style={[
              styles.titleTextiner,
              {top: hp('3.5%'), position: 'absolute', alignSelf: 'center'},
            ]}>
            Upload Picture
          </Text>

          <View style={{flexDirection: 'row', marginTop: hp('2.2%')}}>
            <TouchableOpacity
              onPress={openCamera}
              style={[
                styles.modalButton,
                {
                  backgroundColor: '#323236',
                },
              ]}>
              <Image
                style={{
                  height: hp('6%'),
                  width: hp('6%'),
                  resizeMode: 'contain',
                  marginVertical: 10,
                }}
                source={require('../../../assets/take-photo.png')}
              />
              <Text style={[styles.modalButtonText, {color: '#EBEBF599'}]}>
                Take Photo
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={openGalleryAlternative}
              style={[
                styles.modalButton,
                {
                  backgroundColor: '#323236',
                },
              ]}>
              <Image
                style={{
                  height: hp('6%'),
                  width: hp('6%'),
                  resizeMode: 'contain',
                  marginVertical: 10,
                }}
                source={require('../../../assets/open-galery.png')}
              />
              <Text style={[styles.modalButtonText, {color: '#EBEBF599'}]}>
                Gallery
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  ImageContainer: {
    flexDirection: 'column',
    marginTop: hp('2.1%'),
    justifyContent: 'space-around',
  },
  CameraIcon: {
    height: hp('5.8'),
    width: hp('5.8'),
    position: 'absolute',
    marginTop: hp('4'),
    alignSelf: 'center',
    justifyContent: 'center',
  },
  pickerImagestyle: {
    height: wp('27%'),
    borderRadius: 12,
    backgroundColor: '#323236',
  },
  ImageView: {
    borderRadius: 12,
    alignSelf: 'center',
    backgroundColor: '#323236',
  },
  modalButton: {
    padding: 1,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 5,
    marginHorizontal: wp('5.8%'),
    height: hp('17%'),
    width: hp('17%'),
  },
  modalButtonText: {
    fontSize: hp('2%'),
    fontWeight: '600',
    color: '#2A5235',
    fontStyle: 'normal',
    fontFamily: 'Roboto-Medium',
  },
  titleTextiner: {
    fontSize: hp('2.1%'),
    fontWeight: '600',
    color: '#fff',
    fontStyle: 'normal',
    fontFamily: 'Roboto-Medium',
  },
  titleText: {
    fontSize: hp('2%'),
    fontWeight: '600',
    color: '#fff',
    fontStyle: 'normal',
    fontFamily: 'Roboto-Medium',
    marginLeft: 6,
  },
  pickerModal: {
    padding: 5,
    alignSelf: 'center',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    height: hp('36%'),
    width: wp('100%'),
    position: 'absolute',
    bottom: -25,
  },
  crossIcon: {
    height: hp('2.6%'),
    width: hp('2.6%'),
  },
  crossView: {
    position: 'absolute',
    left: 10,
    top: 10,
  },
  uperLine: {
    height: 4,
    width: 35,
    backgroundColor: '#EBEBF54D',
    borderRadius: 10,
    alignSelf: 'center',
  },
  dropdown: {
    height: hp('6%'),
    borderRadius: 8,
    backgroundColor: '#323236',
    paddingHorizontal: 12,
    marginHorizontal: 12,
  },
});
export default PicturesSelectionFieldAlert;
