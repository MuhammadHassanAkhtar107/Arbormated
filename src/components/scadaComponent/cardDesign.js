import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';

const infoIcon = require('../../../assets/feedback-white.png');
const closeIcon = require('../../../assets/cross-icon-black.png');

const InfoCard = ({title, description, onClose}) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Image source={infoIcon} style={styles.icon} />
        </View>
        <Text style={styles.title}>{title}</Text>
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <Image source={closeIcon} style={styles.closeIcon} />
        </TouchableOpacity>
      </View>
      <View style={{marginLeft: 34, width: '74%'}}>
        <Text style={styles.description}>{description}</Text>
      </View>
    </View>
  );
};

const ThreedCard = () => {
  const handleCloseAuto = () => {
  
  };

  const handleCloseManual = () => {
  
  };

  return (
    <View style={styles.container}>
      <InfoCard
        title="Switched to Auto Mode"
        description="Pump follows block station schedule. Water pressure will be adjusted automatically based on needs. RPM control and target frequency will be disabled"
        onClose={handleCloseAuto}
      />
      <InfoCard
        title="Switched to Manual Mode"
        description="Pump settings can now be adjusted manually, you can control the Pump's RPM, frequency, and pressure directly. Scheduled irrigation will be paused until Manual Mode is turned off"
        onClose={handleCloseManual}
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
    marginTop: 20,
  },
  card: {
    width: '94%',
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
    marginBottom: 10,
  },
  iconContainer: {
    marginRight: 10,
  },
  icon: {
    width: 24,
    height: 24,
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
    lineHeight: 20,
  },
});

export default ThreedCard;
