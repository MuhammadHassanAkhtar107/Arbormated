import React from 'react';
import {StyleSheet} from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';

const SpinnerComponent = ({loading}) => {
  return (
    <Spinner
      visible={loading}
      color="#2A5235"
      size={50}
      textStyle={styles.spinnerTextStyle}
    />
  );
};

const styles = StyleSheet.create({
  spinnerTextStyle: {
    color: '#FFF',
  },
});

export default SpinnerComponent;
