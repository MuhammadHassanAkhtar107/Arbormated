import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const infoIcon = require('../../../assets/warning-icon.png');
const closeIcon = require('../../../assets/cross-icon-black.png');

const InfoCard = ({
  title,
  description,
  retryText,
  onClose,
  iconTintColor,
  titleTop,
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
      </View>
    </View>
  );
};

const ThreedCardblock = () => {
  const handleClose = cardName => {};

  return (
    <View style={styles.container}>
      <InfoCard
        title="High Soil Water Tension!"
        description="Current tension: 120 kPa. Soil is too dry, increasing irrigation cycles MAY help."
        onClose={() => handleClose('High Soil Water Tension')}
        iconTintColor="#FF453A"
        titleTop="#FF453A"
      />
      <InfoCard
        title="Water Pressure Too Low!"
        description="Block pressure will start until pressure stabilizes. Check turbine or turn off some valve."
        retryText="Retry in 5 min..."
        onClose={() => handleClose('Water Pressure Too Low')}
        titleTop="#FFD60A"
      />
      <InfoCard
        title="Current Moisture is Low!"
        description="Immediate irrigation recommended."
        onClose={() => handleClose('Current Moisture is Low')}
        titleTop="#FFD60A"
      />
      <InfoCard
        title="Turbine Irrigation is OFF!"
        description="Irrigation will not start until turbine is running."
        onClose={() => handleClose('Turbine Irrigation is OFF')}
        titleTop="#FFD60A"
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
    marginTop: 1,
  },
  card: {
    width: '92%',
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
    width: 14,
    height: 14,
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
});

export default ThreedCardblock;
