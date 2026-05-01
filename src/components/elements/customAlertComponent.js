import React from 'react';
import {Modal, View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const CustomAlert = ({visible, title, message, onClose, backgroundColor}) => {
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
              backgroundColor: backgroundColor ? '#becfbf' : '#fff',
              paddingHorizontal: backgroundColor ? wp('8.4%') : wp('4.4%'),
            },
          ]}>
          <Text style={styles.title}>{title}</Text>
          <View style={styles.marginLine}></View>
          <Text
            style={[
              styles.message,
              {fontFamily: backgroundColor ? 'Roboto-Light' : 'Roboto-Medium'},
            ]}>
            {message}
          </Text>
          <TouchableOpacity onPress={onClose}>
            <LinearGradient
              colors={['rgba(48, 107, 66, 1)', 'rgba(117, 159, 102, 1)']}
              start={{x: 0, y: 0.5}}
              end={{x: 1, y: 0.5}}
              style={styles.button}>
              <Text style={styles.buttonText}>OK</Text>
            </LinearGradient>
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
    paddingVertical: hp('1.8%'),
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
    fontSize: hp('2.7%'),
    fontWeight: 'bold',
    marginTop: -hp('1%'),
    color: '#E43939',
    fontStyle: 'normal',
    fontFamily: 'Roboto-Medium',
  },
  message: {
    fontSize: hp('2%'),
    color: '#306B42',
    fontStyle: 'normal',
    fontFamily: 'Roboto-Medium',
  },
  button: {
    borderRadius: 5,
    height: hp('4.25%'),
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
    backgroundColor: 'rgba(130, 184, 145, 0.74)',
    marginVertical: hp('1.2%'),
  },
});

export default CustomAlert;
