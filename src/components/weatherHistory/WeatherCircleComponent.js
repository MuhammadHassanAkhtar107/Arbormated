import React from 'react';
import {TouchableWithoutFeedback} from 'react-native';
import Svg, {Circle, Defs, LinearGradient, Stop, Text} from 'react-native-svg';

const WeatherCircle = ({value, label, color, unit, x, width, height}) => {
  const strokeWidth = 5;
  const radius = 50;
  const maxProgress = 100;
  const circumference = 2 * Math.PI * radius;
  const centerX = 50;
  const centerY = 50;

  const calculateProgressOffset = val => {
    return ((maxProgress - val) / maxProgress) * circumference;
  };

  return (
    <TouchableWithoutFeedback>
      <Svg
        width={width}
        height={height}
        viewBox="-3 -2 110 110"
        pointerEvents="box-none">
        <Defs>
          <LinearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#fff" stopOpacity="1" />
          </LinearGradient>
        </Defs>
        <Circle
          cx={centerX}
          cy={centerY}
          r={radius}
          stroke="#EBEBF599"
          strokeWidth={5}
          fill="none"
        />
        <Circle
          cx={centerX}
          cy={centerY}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={`${0.9 * circumference} ${circumference}`}
          strokeDashoffset={calculateProgressOffset(value)}
          strokeLinecap="round"
          fill="none"
          rotation="30"
          origin="50, 50"
        />
        <Text
          x={x}
          y="49"
          textAnchor="middle"
          fontSize="22"
          fill={color}
          fontWeight={'600'}>
          {`${value}${unit}`}
        </Text>
        <Text x="50" y="70" textAnchor="middle" fontSize="13" fill="gray">
          {label}
        </Text>
      </Svg>
    </TouchableWithoutFeedback>
  );
};

export default WeatherCircle;
