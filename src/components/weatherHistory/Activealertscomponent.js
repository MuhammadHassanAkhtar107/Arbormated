import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const ActiveAlertsComponent = ({
  title,
  message,
  alertColor,
  iconSource,
  onPressAction,
}) => {
  return (
    <TouchableWithoutFeedback>
      <View style={styles.container}>
        <View style={styles.activeAlert}>
          <Image source={iconSource} style={styles.alertIcon} />
          <View style={styles.activeAlertContent}>
            <Text style={[styles.alertTitle, {color: alertColor}]}>
              {title}
            </Text>
            <Text style={styles.alertMessage}>{message}</Text>
            <TouchableOpacity
              style={styles.takeActionView}
              onPress={onPressAction}>
              <Text style={styles.takeActionText}>Take Action</Text>
              <Image
                source={require('../../../assets/arrow_forward.png')}
                style={styles.arrowForwardImg}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default ActiveAlertsComponent;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  activeAlert: {
    width: wp('90%'),
    borderRadius: 14,
    padding: 10,
    backgroundColor: 'rgba(118, 118, 128, 0.24)',
    marginTop: hp('1%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  alertIcon: {
    width: wp('11%'),
    height: hp('5%'),
    resizeMode: 'contain',
  },
  activeAlertContent: {
    flexDirection: 'column',
    width: wp('70%'),
  },
  alertTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  alertMessage: {
    fontSize: 14,
    color: '#EBEBF599',
    lineHeight: 20,
    marginTop: hp('0.5%'),
  },
  takeActionView: {
    flexDirection: 'row',
    marginTop: hp('2%'),
    alignItems: 'center',
  },
  takeActionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  arrowForwardImg: {
    width: wp('6%'),
    height: hp('2%'),
    marginLeft: wp('2%'),
  },
});
