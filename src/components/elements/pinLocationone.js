import React, {useState, useEffect} from 'react';
import {StyleSheet, Image} from 'react-native';
import {Marker} from 'react-native-maps';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
const PinLocationoneComponent = ({coordinate, onPress}) => {
  return (
    <Marker.Animated
      onPress={onPress}
      coordinate={coordinate}
      style={{height: 40, width: 40}}>
      <Image
        source={require('../../../assets/crossicongreen.png')}
        style={styles.pinIconDote}
      />
    </Marker.Animated>
  );
};
const styles = StyleSheet.create({
  pinIconDote: {
    width: hp('3.2%'),
    height: hp('3.2%'),
    zIndex: 300,
    alignSelf: 'center',
    resizeMode: 'contain',
  },
});

export default PinLocationoneComponent;
