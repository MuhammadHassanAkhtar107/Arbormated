import React, {useEffect, useState} from 'react';
import {View, Text, StyleSheet, Animated, Image} from 'react-native';

const AlertFromTopComponent = ({
  type,
  message = 'Pass any text',
  visible,
  onDismiss,
}) => {
  const [slideAnim] = useState(new Animated.Value(-100));

  useEffect(() => {
    if (visible) {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
      const timer = setTimeout(() => {
        dismissAlert();
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [visible]);

  const dismissAlert = () => {
    Animated.timing(slideAnim, {
      toValue: -100,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      if (onDismiss) {
        onDismiss();
      }
    });
  };

  if (!visible) return null;

  const alertStyle = [
    styles.alertContainer,
    type === 'success' ? styles.success : styles.error,
    {transform: [{translateY: slideAnim}]},
  ];

  const iconSource =
    type === 'success'
      ? require('../../../assets/tick-icon-green.png')
      : require('../../../assets/new-cross-icon.png');
  return (
    <View style={styles.overlay}>
      <Animated.View style={alertStyle}>
        <View style={styles.content}>
          <Image source={iconSource} style={styles.icon} />
          <Text style={styles.message}>{message}</Text>
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  alertContainer: {
    position: 'absolute',
    top: 0,
    width: '90%',
    paddingVertical: 6,
    paddingHorizontal: 4,
    borderRadius: 10,
    zIndex: 1000,
    alignItems: 'center',
  },
  success: {
    backgroundColor: '#ffffff',
  },
  error: {
    backgroundColor: '#ffffff',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: 24,
    height: 24,
    marginRight: 10,
  },
  message: {
    color: '#000',
    fontSize: 14,
    fontWeight: '400',
    flex: 1,
  },
});

export default AlertFromTopComponent;
