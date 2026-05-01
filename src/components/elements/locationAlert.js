import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {BlurView} from '@react-native-community/blur';
import Modal from 'react-native-modal';

const LocationAlertModal = ({visible, onSetLocation, onClose}) => {
  return (
    <Modal
      isVisible={visible}
      backdropColor="rgba(25, 25, 25, 0.2)"
      backdropOpacity={0.2}
      onBackdropPress={onClose}
      onRequestClose={onClose}
      animationIn="fadeIn"
      animationOut="fadeOut">
      <View style={styles.modalContainer}>
        <BlurView style={styles.blurContainer} blurType="dark" blurAmount={10}>
          <View style={styles.modalContent}>
            <Text style={styles.title}>Missing Location!</Text>
            <Text style={styles.message}>
              A location is required to save this alert. Please set a location
              before proceeding.
            </Text>
            {/* <View style={{height: 1, width: 'auto'}}></View> */}
            <TouchableOpacity style={styles.button} onPress={onSetLocation}>
              <Text style={styles.buttonText}>Set Location</Text>
            </TouchableOpacity>
          </View>
        </BlurView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    // flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  blurContainer: {
    width: '90%',
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: 'rgba(25, 25, 25, 1)',
  },
  modalContent: {
    backgroundColor: 'rgba(25, 25, 25, 1)',
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
  },
  title: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  message: {
    color: 'white',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
  },
  button: {
    // backgroundColor: '#00FF00',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 5,
    marginBottom: -20,
  },
  buttonText: {
    color: '#2DB56A',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default LocationAlertModal;
