import React from 'react';
import {View, StyleSheet} from 'react-native';
import CheckBox from 'react-native-check-box';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
const MyCheckBox = ({isChecked, onClick}) => {
  return (
    <View style={styles.container}>
      <CheckBox
        style={styles.checkbox}
        onClick={onClick}
        isChecked={isChecked}
        checkBoxColor={'#2DB56A'}
        checkedCheckBoxColor={'#2DB56A'}
        uncheckedCheckBoxColor={'#2DB56A'}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: '8%',
  },
  checkbox: {
    flex: 1,
  },
  text: {
    fontSize: hp('1.9%'),
    marginLeft: 10,
  },
});

export default MyCheckBox;
