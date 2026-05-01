import React, {useState} from 'react';
import {
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  View,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const TextInputSimple = ({
  paddingLeft,
  placeholder,
  placeholderColor,
  fontSize,
  color,
  marginLeft,
  fontWeight,
  width,
  marginTop,
  secureTextEntry,
  marginHorizontal,
  padding,
  textAlign,
  borderColor,
  borderWidth,
  borderRadius,
  height,
  onChangeText,
  value,
  keyboardType,
  eyeIcon,
  handlEyeIcon,
  multiline,
  maxLength,
  numberOfLines,
  paddingHorizontal,
  zIndex,
  editable,
  selection,
  shadowOffset,
  shadowOpacity,
  shadowRadius,
  shadowColor,
  elevation,
  opacity,
  backgroundColor,
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(true);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
    if (handlEyeIcon) {
      handlEyeIcon();
    }
  };
  return (
    <>
      <View style={{flexDirection: 'row'}}>
        <TextInput
          style={{
            fontSize,
            color,
            marginLeft,
            paddingLeft,
            fontWeight,
            width,
            height,
            marginTop,
            zIndex,
            marginHorizontal,
            textAlign,
            padding,
            borderColor,
            borderWidth,
            backgroundColor,
            borderRadius,
            paddingHorizontal,
            fontStyle: 'normal',
            fontFamily: 'Roboto-Medium',
            shadowOffset,
            shadowOpacity,
            shadowRadius,
            shadowColor,
            elevation,
            opacity,
          }}
          placeholder={placeholder}
          placeholderTextColor={placeholderColor}
          secureTextEntry={isPasswordVisible}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          value={value}
          multiline={multiline}
          maxLength={maxLength}
          numberOfLines={numberOfLines}
          autoComplete="off"
          scrollEnabled={true}
          editable={editable}
          selection={selection}
          fontFamily="Roboto-Medium"
          fontStyle="normal"
        />
        {eyeIcon && (
          <TouchableOpacity
            onPress={togglePasswordVisibility}
            style={{justifyContent: 'center'}}>
            <Image
              source={
                isPasswordVisible
                  ? require('../../../assets/eye-icon.png')
                  : require('../../../assets/eye-icon-true.png')
              }
              style={styles.eyeicon}
            />
          </TouchableOpacity>
        )}
      </View>
    </>
  );
};

export default TextInputSimple;
const styles = StyleSheet.create({
  eyeicon: {
    height: hp('3.1%'),
    width: hp('3.1%'),
    resizeMode: 'contain',
    marginLeft: -wp('8.5%'),
    position: 'absolute',
    bottom: hp('1.5%'),
  },
});
