import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const closeIcon = require('../../../assets/cross-icon-black.png');

const InfoCard = ({
  title,
  description,
  retryText,
  onClose,
  iconTintColor,
  titleTop,
  infoIcon,
  TakeAction,
}) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Image
            source={infoIcon}
            style={[styles.icon, {tintColor: iconTintColor}]}
          />
        </View>
        <Text style={[styles.title, {color: titleTop}]}>{title}</Text>
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <Image source={closeIcon} style={styles.closeIcon} />
        </TouchableOpacity>
      </View>
      <View style={{marginLeft: 34, width: '74%'}}>
        <Text style={styles.description}>{description}</Text>
        {retryText && <Text style={styles.retryText}>{retryText}</Text>}
        {TakeAction && (
          <TouchableOpacity
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: hp('1%'),
            }}>
            <Text style={styles.TakeActiveText}>Take Action</Text>
            <Image
              source={require('../../../assets/arrow-r-white.png')}
              style={[styles.TakeActiveIcon, {marginLeft: wp('3%')}]}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const ActiveAlertsCard = () => {
  const handleClose = cardName => {};

  return (
    <View style={styles.container}>
      <InfoCard
        title="GW-002 is Offline!"
        description="Last sync: 2 hours ago. Check connectivity."
        onClose={() => handleClose('High Soil Water Tension')}
        TakeAction
        iconTintColor="#FF453A"
        titleTop="#FF453A"
        infoIcon={require('../../../assets/SignalRedIcon.png')}
      />
      <InfoCard
        title="ND-307 Low Battery (12%)"
        description="Recharge soon to avoid data loss."
        TakeAction
        onClose={() => handleClose('Water Pressure Too Low')}
        titleTop="#FFD60A"
        infoIcon={require('../../../assets/warning-icon.png')}
      />
      <InfoCard
        title="ND-112 Low Soil Moisture"
        description="Last sync: 2 hours ago. Check connectivity."
        onClose={() => handleClose('Current Moisture is Low')}
        TakeAction
        titleTop="#FFD60A"
        infoIcon={require('../../../assets/warning-icon.png')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  card: {
    width: '100%',
    backgroundColor: '#1c1c1f',
    borderRadius: 10,
    padding: 15,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  iconContainer: {
    marginRight: 14,
  },
  icon: {
    height: hp('3.5%'),
    width: hp('3.5%'),
    resizeMode: 'contain',
  },
  title: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  closeButton: {
    padding: 5,
  },
  closeIcon: {
    width: wp('3.9%'),
    height: wp('3.9%'),
  },
  description: {
    color: '#EBEBF599',
    fontSize: 14,
    lineHeight: 18,
    marginLeft: 7,
  },
  retryText: {
    color: '#fff',
    fontSize: 14,
    lineHeight: 20,
    marginTop: 5,
    marginLeft: 7,
  },
  TakeActiveText: {
    color: '#fff',
    fontSize: wp('3.9%'),
    marginLeft: wp('2%'),
  },
  TakeActiveIcon: {
    width: wp('3%'),
    height: wp('3%'),
  },
});

export default ActiveAlertsCard;
