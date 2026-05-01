import React from 'react';
import {View, Image, StyleSheet, TouchableOpacity, Text} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const HeaderComponent = ({
  logoIconImage,
  bellIcon,
  eyeIcon,
  arrowIcon,
  title,
  position,
  onPressGoback,
  hideItems,
  backgroundColor,
}) => {
  return (
    <View
      style={[
        styles.container,
        {backgroundColor: backgroundColor ? backgroundColor : 'transparent'},
      ]}>
      {arrowIcon && (
        <View
          style={{
            flexDirection: 'row',
            marginTop: hp('6%'),
            position: position || 'absolute',
          }}>
          <TouchableOpacity onPress={onPressGoback}>
            <Image source={arrowIcon} style={styles.arrowStyle} />
          </TouchableOpacity>
          <Text style={styles.titleText}>{title}</Text>
        </View>
      )}
      <View style={styles.inerContainer}>
        {logoIconImage && (
          <Image source={logoIconImage} style={styles.headerStyle} />
        )}
        {bellIcon && (
          <View style={[styles.bellView, {marginLeft: wp('12%')}]}>
            <Image source={bellIcon} style={styles.bellIconStyle} />
          </View>
        )}
        {eyeIcon && (
          <TouchableOpacity style={styles.bellView} onPress={hideItems}>
            <Image source={eyeIcon} style={styles.eyeIconStyle} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    zIndex: 20,
    width: wp('100%'),
    height: hp('11.85%'),
    backgroundColor: 'transparent',
  },
  inerContainer: {
    justifyContent: 'space-around',
    flexDirection: 'row',
    marginTop: hp('2.5%'),
  },
  headerStyle: {
    width: wp('50.4%'),
    height: hp('10.5%'),
    resizeMode: 'contain',
  },
  bellView: {
    width: hp('5.4%'),
    height: hp('5.4%'),
    borderRadius: 10,
    // backgroundColor: 'rgba(42, 58, 58, 0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    // borderWidth: 1,
    // borderColor: 'rgba(255, 255, 255, 0.35)',
    // opacity: 0.9,
    marginTop: hp('2.5%'),
  },
  bellIconStyle: {
    width: hp('5.4%'),
    height: hp('5.4%'),
    resizeMode: 'contain',
  },
  eyeIconStyle: {
    width: hp('3%'),
    height: hp('3%'),
    resizeMode: 'contain',
  },
  arrowStyle: {
    width: hp('4%'),
    height: hp('4%'),
    resizeMode: 'contain',
    marginLeft: wp('3%'),
  },
  titleText: {
    fontSize: hp('2.2%'),
    color: '#fff',
    fontWeight: '600',
    marginTop: 4,
    marginLeft: 6,
  },
});

export default HeaderComponent;
