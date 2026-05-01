import React from 'react';
import {View, Text, TouchableOpacity, Pressable} from 'react-native';

const HighlightedButtonComponent = ({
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
  onPressIn,
  onPressOut,
  position,
  borderColor,
  borderWidth,
  marginVertical,
  disabled,
}) => {
  return (
    <View style={{justifyContent: 'center'}}>
      <Pressable
        onPress={disabled ? null : onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        disabled={disabled}
        style={{
          height,
          width,
          borderRadius,
          backgroundColor,
          justifyContent,
          padding,
          marginRight,
          marginLeft,
          marginTop,
          borderColor,
          borderWidth,
          marginVertical,
          position,
        }}>
        <Text
          style={{
            fontSize,
            fontWeight,
            textAlign,
            color,
            alignSelf: TitleAlignself,
            fontStyle: 'normal',
            fontFamily: 'Roboto-Medium',
          }}>
          {Buttontitle}
        </Text>
      </Pressable>
    </View>
  );
};

export default HighlightedButtonComponent;
