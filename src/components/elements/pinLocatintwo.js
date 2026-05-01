import React, {useState, useEffect} from 'react';
import {StyleSheet, Image} from 'react-native';
import {Marker} from 'react-native-maps';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
const PinLocationtwoComponent = ({coordinate, onPress}) => {
  return (
    <Marker.Animated
      style={{height: 40, width: 40}}
      coordinate={coordinate}
      onPress={onPress}>
      <Image
        source={require('../../../assets/tickgreen.png')}
        style={styles.pinIconDote}
      />
    </Marker.Animated>
  );
};
const styles = StyleSheet.create({
  pinIconDote: {
    width: hp('4.8%'),
    height: hp('4.8%'),
    zIndex: 300,
    alignSelf: 'center',
    resizeMode: 'contain',
  },
});

export default PinLocationtwoComponent;
