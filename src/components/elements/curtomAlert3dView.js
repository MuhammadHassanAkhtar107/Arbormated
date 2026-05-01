import React from 'react';
import {Modal, View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const CustomAlertThreed = ({
  visible,
  title,
  message,
  onClose,
  backgroundColor,
}) => {
  return (
    <Modal transparent visible={visible} animationType="fade">
      <TouchableOpacity
        style={[
          styles.overlay,
          {
            backgroundColor: backgroundColor
              ? 'rgba(0, 0, 0, 0)'
              : 'rgba(0, 0, 0, 0.5)',
          },
        ]}
        activeOpacity={1}
        onPress={onClose}>
        <View
          style={[
            styles.container,
            {
              backgroundColor: backgroundColor ? '#181818' : '#181818',
              paddingHorizontal: backgroundColor ? wp('8.4%') : wp('4.4%'),
            },
          ]}>
          <Text style={styles.title}>{title}</Text>

          <Text
            style={[
              styles.message,
              {fontFamily: backgroundColor ? 'Roboto-Light' : 'Roboto-Medium'},
            ]}>
            {message}
          </Text>
          <View style={styles.marginLine}></View>
          <TouchableOpacity onPress={onClose}>
            <Text style={styles.buttonText}>OK</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowOffset: {
      width: 2,
      height: 2,
    },
    shadowOpacity: 0.9,
    shadowRadius: 3,
    elevation: 4,
    shadowColor: '#000',
  },
  container: {
    backgroundColor: '#fff',
    // padding: 16,
    paddingVertical: hp('2.2%'),
    paddingHorizontal: wp('4.4%'),
    borderRadius: 10,
    alignItems: 'center',
    height: 'auto',
    width: 'auto',
    shadowOffset: {
      width: 2,
      height: 2,
    },
    shadowOpacity: 0.9,
    shadowRadius: 3,
    elevation: 4,
    shadowColor: '#000',
  },
  title: {
    fontSize: hp('2.4%'),
    fontWeight: 'bold',
    marginTop: -hp('1%'),
    color: '#fff',
    fontStyle: 'normal',
    fontFamily: 'Roboto-Medium',
  },
  message: {
    fontSize: hp('2%'),
    marginVertical: 7,
    color: '#fff',
    fontStyle: 'normal',
    fontFamily: 'Roboto-Medium',
    textAlign: 'center',
  },
  button: {
    borderRadius: 5,
    height: hp('1.25%'),
    width: wp('26.25%'),
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: hp('1.6%'),
  },
  buttonText: {
    color: '#fff',
    fontSize: hp('2.2%'),
    alignSelf: 'center',
    fontStyle: 'normal',
    fontFamily: 'Roboto-Medium',
  },
  marginLine: {
    height: 1,
    width: wp('55%'),
    backgroundColor: '#242425',
    marginVertical: hp('1.2%'),
  },
});

export default CustomAlertThreed;
