import React from 'react';
import {View, Text, Image, StyleSheet, TouchableOpacity} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {leftarrowwhiteImg, tuneHeaderImage} from './imagesComponent';

const HeaderComponent2 = ({
  HeaderText,
  onBackPress,
  RightImage = false,
  lineBottom = true,
  RightText = false,
  AddText,
  TextColor,
}) => {
  return (
    <View style={styles.MainView}>
      <TouchableOpacity onPress={onBackPress} style={styles.backButton}>
        <Image style={styles.imageLeft} source={leftarrowwhiteImg} />
        <Text style={styles.headerText}>{HeaderText}</Text>
      </TouchableOpacity>

      {RightImage && (
        <TouchableOpacity>
          <Image style={styles.tuneIcon} source={tuneHeaderImage} />
        </TouchableOpacity>
      )}

      {RightText && (
        <TouchableOpacity>
          <Text style={[styles.righttextstyle, {color: TextColor}]}>
            {AddText}
          </Text>
        </TouchableOpacity>
      )}

      {lineBottom && (
        <View
          style={{
            width: wp('100%'),
            height: hp('0.3%'),
            backgroundColor: 'rgba(84, 84, 88, 0.65)',
            position: 'absolute',
          }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  MainView: {
    width: wp('100%'),
    height: hp('14%'),
    backgroundColor: '#000',
    paddingHorizontal: wp('3%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingBottom: hp('2%'),
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  imageLeft: {
    width: hp('3.85%'),
    height: hp('3.85%'),
    resizeMode: 'contain',
  },
  headerText: {
    fontSize: hp('2.2%'),
    color: 'white',
    fontWeight: '600',
    marginLeft: wp('2%'),
  },
  tuneIcon: {
    width: hp('3.5%'),
    height: hp('3.5%'),
    resizeMode: 'contain',
    marginRight: wp('2%'),
  },
  Lineargradient: {
    zIndex: 4,
  },
  righttextstyle: {
    fontSize: wp('4%'),
    fontWeight: '600',
    marginRight: wp('1%'),
  },
});

export default HeaderComponent2;
