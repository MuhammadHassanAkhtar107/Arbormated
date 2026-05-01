import React, {useEffect, useRef} from 'react';
import {View, StyleSheet, Animated, Easing} from 'react-native';
import Svg, {Circle} from 'react-native-svg';

const CustomSpinner = ({loading, background}) => {
  const rotateValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const startRotation = () => {
      rotateValue.setValue(0);
      Animated.loop(
        Animated.timing(rotateValue, {
          toValue: 1,
          duration: 1000,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
      ).start();
    };

    if (loading) {
      startRotation();
    } else {
      rotateValue.stopAnimation();
    }

    return () => {
      rotateValue.stopAnimation();
    };
  }, [rotateValue, loading]);

  if (!loading) return null;

  const rotate = rotateValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const circles = [
    {strokeWidth: 8, strokeDashoffset: 200},
    {strokeWidth: 6, strokeDashoffset: 175},
    {strokeWidth: 4, strokeDashoffset: 150},
    {strokeWidth: 2, strokeDashoffset: 125},
    {strokeWidth: 1.5, strokeDashoffset: 100},
  ];

  return (
    <View
      style={[
        styles.container,
        {backgroundColor: background ? 'rgba(0,0,0,0)' : 'rgba(0,0,0,0.5)'},
      ]}>
      <Animated.View style={{transform: [{rotate}]}}>
        <Svg height="50" width="50" viewBox="0 0 100 100">
          {circles.map((circle, index) => (
            <Circle
              key={index}
              cx="50"
              cy="50"
              r="40"
              stroke="#2A5235"
              strokeWidth={circle.strokeWidth}
              fill="none"
              strokeDasharray="290"
              strokeDashoffset={circle.strokeDashoffset}
              strokeLinecap="round"
            />
          ))}
        </Svg>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
});

export default CustomSpinner;
