import React, {useState} from 'react';
import {View, Text, StyleSheet, Image} from 'react-native';
import {Dropdown} from 'react-native-element-dropdown';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const DropdownAlertComponent = ({AlertType, Priority}) => {
  const [alertType, setAlertType] = useState(null);
  const [priority, setPriority] = useState(null);
  const [isAlertFocus, setIsAlertFocus] = useState(false);
  const [isPriorityFocus, setIsPriorityFocus] = useState(false);

  const alertTypes = [
    {label: 'Irrigation', value: '1'},
    {label: 'Hardware', value: '2'},
    {label: 'System', value: '3'},
  ];

  const priorityLevels = [
    {label: 'High', value: '1'},
    {label: 'Medium', value: '2'},
    {label: 'Low', value: '3'},
  ];

  return (
    <View style={styles.container}>
      {/* Alert Type Dropdown */}
      <View style={styles.dropdownContainer}>
        <Text style={styles.label}>Alert Type</Text>
        <Dropdown
          style={styles.dropdown}
          placeholderStyle={styles.placeholderStyle}
          selectedTextStyle={styles.selectedTextStyle}
          iconStyle={styles.iconStyle}
          data={alertTypes}
          labelField="label"
          valueField="value"
          placeholder="Select alert"
          value={alertType}
          onFocus={() => setIsAlertFocus(true)}
          onBlur={() => setIsAlertFocus(false)}
          onChange={item => {
            setAlertType(item.value);
            AlertType(item.label);
            setIsAlertFocus(false);
          }}
          renderRightIcon={() => (
            <Image
              style={styles.renderIcon}
              source={
                isAlertFocus
                  ? require('../../../assets/up-arrow.png') // Up arrow when focused
                  : require('../../../assets/bottomarrow.png') // Down arrow when not focused
              }
            />
          )}
        />
      </View>

      {/* Priority Dropdown */}
      <View style={styles.dropdownContainer}>
        <Text style={styles.label}>Priority</Text>
        <Dropdown
          style={styles.dropdown}
          placeholderStyle={styles.placeholderStyle}
          selectedTextStyle={styles.selectedTextStyle}
          iconStyle={styles.iconStyle}
          data={priorityLevels}
          labelField="label"
          valueField="value"
          placeholder="Select priority"
          value={priority}
          onFocus={() => setIsPriorityFocus(true)}
          onBlur={() => setIsPriorityFocus(false)}
          onChange={item => {
            setPriority(item.value);
            Priority(item.label);
            setIsPriorityFocus(false);
          }}
          renderRightIcon={() => (
            <Image
              style={styles.renderIcon}
              source={
                isPriorityFocus
                  ? require('../../../assets/up-arrow.png') // Up arrow when focused
                  : require('../../../assets/bottomarrow.png') // Down arrow when not focused
              }
            />
          )}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: 'transparent',
    alignSelf: 'center',
  },
  dropdownContainer: {
    width: wp('50%'),
    flexDirection: 'column',
  },
  label: {
    color: '#ffffff',
    fontSize: 16,
    marginBottom: 8,
    left: 16,
  },
  dropdown: {
    height: hp('6%'),
    borderRadius: 8,
    backgroundColor: '#323236', // Dark gray background
    paddingHorizontal: 12,
    marginHorizontal: 12,
  },
  placeholderStyle: {
    color: '#EBEBF599',
    fontSize: 14,
  },
  selectedTextStyle: {
    color: '#ffffff',
    fontSize: 14,
  },
  iconStyle: {
    marginRight: 10, // Adjust icon position if needed
  },
  renderIcon: {
    height: 16,
    width: 16,
  },
});

export default DropdownAlertComponent;
