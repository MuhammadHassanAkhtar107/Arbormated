import React, {useState} from 'react';
import {
  View,
  TextInput,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const SimpleTextInput = ({
  placeholder,
  placeholderTextColor,
  secureTextEntry,
  value,
  onChangeText,
  icon,
  height = 50,
  borderColor = '#ccc',
  borderWidth = 1,
  borderRadius = 8,
  color = '#000',
  fontSize = 16,
  fontWeight = 'normal',
  eyeIcon,
  handleEyeIcon,
  backgroundColor = '#fff',
  onFocus,
  onBlur,
  width = wp('90%'),
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(secureTextEntry);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
    if (handleEyeIcon) handleEyeIcon();
  };

  return (
    <View
      style={[
        styles.container,
        {
          height,
          borderColor,
          borderWidth,
          borderRadius,
          backgroundColor,
          width,
        },
      ]}>
      {icon && <Image source={icon} style={styles.icon} />}

      <TextInput
        style={[
          styles.input,
          {
            height,
            color,
            fontSize,
            fontWeight,
          },
        ]}
        placeholder={placeholder}
        placeholderTextColor={placeholderTextColor}
        secureTextEntry={isPasswordVisible}
        onChangeText={onChangeText}
        value={value}
        autoComplete="off"
        onFocus={onFocus}
        onBlur={onBlur}
      />

      {eyeIcon && (
        <TouchableOpacity
          onPress={togglePasswordVisibility}
          style={styles.eyeIconContainer}>
          <Image
            source={
              isPasswordVisible
                ? require('../../../assets/eye-icon.png')
                : require('../../../assets/eye-icon-true.png')
            }
            style={styles.eyeIcon}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    paddingHorizontal: wp('2.5%'),
  },
  input: {
    flex: 1,
    paddingHorizontal: wp('2.5%'),
  },
  icon: {
    height: hp('3.5%'),
    width: hp('3%'),
    resizeMode: 'contain',
    marginRight: wp('2%'),
  },
  eyeIconContainer: {
    position: 'absolute',
    right: wp('2.5%'),
    height: '100%',
    justifyContent: 'center',
  },
  eyeIcon: {
    height: hp('3%'),
    width: hp('3%'),
    resizeMode: 'contain',
  },
});

export default SimpleTextInput;
