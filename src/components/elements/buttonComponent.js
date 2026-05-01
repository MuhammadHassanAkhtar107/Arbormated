import React from 'react';
import {View, Text, TouchableOpacity, Image} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
const ButtonComponent = ({
  onPress,
  height,
  width,
  borderRadius,
  backgroundColor,
  fontSize,
  fontWeight,
  Buttontitle,
  color,
  TitleAlignself,
  justifyContent,
  padding,
  marginRight,
  marginLeft,
  textAlign,
  marginTop,
  borderColor,
  borderWidth,
  alignSelf,
  textShadowColor,
  textShadowOffset,
  textShadowRadius,
  marginToptext,
  textStyle,
  icon,
  flexDirection,
  iconImage,
  paddingVertical,
  paddingHorizontal,
  alignItems,
  disabled,
}) => {
  return (
    <View style={{justifyContent: 'center'}}>
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled}
        style={{
          height,
          width,
          borderRadius,
          backgroundColor,
          justifyContent,
          padding,
          paddingVertical,
          paddingHorizontal,
          marginRight,
          marginLeft,
          marginTop,
          borderColor,
          borderWidth,
          alignSelf,
          flexDirection,
          alignItems,
        }}>
        {icon && (
          <Image
            source={icon}
            style={{
              height: hp('2%'),
              width: wp('6%'),
              marginRight: 4,
              resizeMode: 'contain',
            }}
          />
        )}
        <Text
          style={[
            {
              fontSize,
              fontWeight,
              textAlign,
              color,
              alignSelf: TitleAlignself,
              marginTop: marginToptext,
              textShadowColor,
              textShadowOffset,
              textShadowRadius,
              fontStyle: 'normal',
              fontFamily: 'Roboto-Medium',
              textDecorationLine: 'none',
            },
            textStyle,
          ]}>
          {Buttontitle}
        </Text>
        {iconImage && (
          <Image
            source={iconImage}
            style={{
              height: 12,
              width: 12,
              resizeMode: 'contain',
              marginLeft: '3%',
              alignSelf: 'center',
            }}
          />
        )}
      </TouchableOpacity>
    </View>
  );
};

export default ButtonComponent;
