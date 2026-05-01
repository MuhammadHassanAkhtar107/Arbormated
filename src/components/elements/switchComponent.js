import React from 'react';
import {
  StyleSheet,
  View,
  Dimensions,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const windowWidth = Dimensions.get('window').width;

const SwitchComponent = ({value, onValueChange}) => {
  const trackWidth = windowWidth < 420 ? wp('13%') : wp('13%');
  const trackHeight = hp('3.9%');
  const thumbSize = hp('3.5%');

  const handleToggle = () => {
    onValueChange(!value);
  };

  return (
    <Pressable
      style={[
        styles.track,
        {
          backgroundColor: value ? '#2DB56A' : 'rgba(228, 57, 57, 0.80)',
          width: trackWidth,
          height: trackHeight,
          borderRadius: 100,
        },
      ]}
      onPress={handleToggle}>
      <View
        style={[
          styles.thumb,
          {
            width: thumbSize,
            height: thumbSize,
            borderRadius: thumbSize / 2,
            left: value ? trackWidth - thumbSize * 1.06 : 1.5,
          },
        ]}
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  track: {
    justifyContent: 'center',
    position: 'relative',
    paddingHorizontal: 10,
  },
  thumb: {
    position: 'absolute',
    top: 1.6,
    backgroundColor: '#fff',
    alignSelf: 'center',
  },
});

export default SwitchComponent;
