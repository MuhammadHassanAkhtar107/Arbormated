import React, {useState} from 'react';
import {View, Image, StyleSheet, TouchableOpacity} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import CustomAlert from './customAlertComponent';

const FloatingButton = ({onPress, moveOnTop}) => {
  const [showAlert, setShowAlert] = useState(false);
  return (
    <View
      style={[styles.Container, {bottom: moveOnTop ? hp('23%') : hp('8%')}]}>
      <View style={styles.AnimationStyle}>
        <View style={styles.blurviewstyle} />
        <View style={styles.blurviewstyleAA} />
        <TouchableOpacity onPress={onPress} style={styles.MiddleView}>
          <Image
            style={styles.AlertIconStyle}
            source={require('../../../assets/addalerticon.png')}
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setShowAlert(true)}
          style={styles.MiddleView}>
          <Image
            style={styles.AlertIconStyle}
            source={require('../../../assets/connectFloatingIcon.png')}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.MiddleView}>
          <Image
            style={styles.AlertIconStyle}
            source={require('../../../assets/myFarmIcon.png')}
          />
        </TouchableOpacity>
      </View>
      <CustomAlert
        visible={showAlert}
        title="Alert!"
        message="kindly define the purpose of this icon"
        onClose={() => setShowAlert(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  Container: {
    zIndex: 5,
    position: 'absolute',
    flexDirection: 'column',
    bottom: hp('10%'),
    right: wp('5%'),
  },
  AnimationStyle: {
    flexDirection: 'column',
    borderRadius: 8,
    marginVertical: hp('1.4%'),
    // width: wp('12%'),
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.35)',
    overflow: 'hidden',
    justifyContent: 'center',
  },
  MiddleView: {
    height: hp('6%'),
    width: wp('11.4%'),
    alignSelf: 'center',
    justifyContent: 'center',
  },
  AlertIconStyle: {
    height: hp('2.6%'),
    width: wp('6%'),
    zIndex: 5,
    alignSelf: 'center',
    resizeMode: 'contain',
  },
  blurviewstyle: {
    ...StyleSheet.absoluteFillObject,
    position: 'absolute',
    borderRadius: 8,
    backgroundColor: 'rgba(34, 34, 34, 0.7)',
  },
  blurviewstyleAA: {
    ...StyleSheet.absoluteFillObject,
    position: 'absolute',
    borderRadius: 8,
    backgroundColor: 'rgba(130, 184, 145, 0.34)',
    opacity: 0.4,
  },
});

export default FloatingButton;
