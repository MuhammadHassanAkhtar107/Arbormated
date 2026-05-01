import React, {useState} from 'react';
import {
  View,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import ImagePicker from 'react-native-image-crop-picker';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const EditProfileImage = ({setImage}) => {
  const navigation = useNavigation();
  const [imageUri, setImageUri] = useState(null);

  const Opencamera = async () => {
    try {
      const image = await ImagePicker.openPicker({
        height: hp('28%'),
        width: hp('28%'),
        cropping: true,
        cropperCircleOverlay: true,
        mediaType: 'photo',
      });

      setImageUri(image.path);
      setImage(image.path);
    } catch (error) {}
  };

  return (
    <View
      style={{
        marginTop: hp('5.2%'),
        flexDirection: 'row',
        alignSelf: 'center',
        zIndex: 2,
      }}>
      <TouchableOpacity onPress={Opencamera}>
        {imageUri ? (
          <Image style={[styles.topicon]} source={{uri: imageUri}} />
        ) : (
          <View
            style={[
              styles.topicon,
              {backgroundColor: 'rgba(130, 184, 145, 0.44)'},
            ]}
          />
        )}
        <View
          style={{
            height: hp('4.1%'),
            width: hp('4.1%'),
            backgroundColor: '#E43939',
            position: 'absolute',
            borderRadius: 50,
            zIndex: 3,
            marginTop: 62,
            marginLeft: 70,
          }}>
          <Image
            style={{
              height: hp('2.7%'),
              width: hp('2.7%'),
              alignSelf: 'center',
              marginTop: 4.5,
            }}
            source={require('../../assets/cameragreen.png')}
          />
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  topicon: {
    height: 100,
    width: 100,
    resizeMode: 'contain',
    zIndex: 2,
    marginTop: -2,
    borderRadius: 100,
    borderColor: '#2A5235',
    borderWidth: 0.5,
    backgroundColor: 'rgba(130, 184, 145, 0.44)',
  },
  lable: {
    color: '#306B42',
    fontSize: 16,
    alignSelf: 'center',
    marginLeft: 15,
    fontWeight: '600',
    alignSelf: 'center',
  },
});

export default EditProfileImage;
