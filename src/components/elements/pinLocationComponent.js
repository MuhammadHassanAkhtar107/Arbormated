import React, {useState, useEffect} from 'react';
import {StyleSheet, Image} from 'react-native';
import {Marker} from 'react-native-maps';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
const PinLocationComponent = ({coordinate, onPress}) => {
  return (
    <>
      <Marker.Animated coordinate={coordinate} onPress={onPress}>
        <Image
          source={require('../../../assets/locationpinfill.png')}
          style={styles.pinIconDote}
        />
      </Marker.Animated>
    </>
  );
};
const styles = StyleSheet.create({
  pinIconDote: {
    width: hp('4.8%'),
    height: hp('4.8%'),
    zIndex: 2000,
    alignSelf: 'center',
    // marginLeft: wp('9.6%'),
    marginTop: hp('4.6%'),
    resizeMode: 'contain',
    // justifyContent: 'center',
  },
});

export default PinLocationComponent;
