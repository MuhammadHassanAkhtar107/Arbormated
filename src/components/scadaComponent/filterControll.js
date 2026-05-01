import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Animated,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import HighlightedButtonComponent from '../elements/highlightedButton';
import ButtonComponent from '../elements/buttonComponent';

const FilterControl = ({}) => {
  const [exportReport, setExportReport] = useState(false);
  const [isEngineOn, setIsEngineOn] = useState(false);
  const switchTranslate = new Animated.Value(isEngineOn ? 25 : 0);
  const [isEngineOnAA, setIsEngineOnAA] = useState(false);
  const switchTranslateAA = new Animated.Value(isEngineOnAA ? 25 : 0);

  const toggleSwitch = () => {
    Animated.timing(switchTranslate, {
      toValue: isEngineOn ? 0 : 20,
      duration: 200,
      useNativeDriver: true,
    }).start();
    setIsEngineOn(!isEngineOn);
  };
  const toggleSwitchSecond = () => {
    Animated.timing(switchTranslateAA, {
      toValue: isEngineOnAA ? 0 : 20,
      duration: 200,
      useNativeDriver: true,
    }).start();
    setIsEngineOnAA(!isEngineOnAA);
  };

  return (
    <>
      <View style={styles.container}>
        <View style={styles.row}>
          <Text style={styles.label}>Current runtime</Text>
          <View style={styles.valueRow}>
            <Image
              source={require('../../../assets/clock-icon-black.png')}
              style={styles.icon}
            />
            <Text style={styles.value}>3h 42m</Text>
          </View>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Total operational hours</Text>
          <View style={styles.valueRow}>
            <Image
              source={require('../../../assets/clock-icon-black.png')}
              style={styles.icon}
            />
            <Text style={styles.value}>287h 0m</Text>
          </View>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Engine status</Text>
          <Text style={[styles.value, styles.active]}>Active</Text>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Image
              source={require('../../../assets/uper-icon-new.png')}
              style={styles.dropdownIcon}
            />
            <Text style={styles.sectionTitle}>
              Water Quality & Filtration Control
            </Text>
          </View>

          {/* Current RPM */}
          <View style={styles.row}>
            <Text style={styles.label}>Inlet water quality</Text>
            <View style={styles.valueRow}>
              <Image
                source={require('../../../assets/waterflow-black.png')}
                style={styles.icon}
              />
              <Text style={styles.value}>85</Text>
              <Text style={styles.unit}>NTU</Text>
            </View>
          </View>

          {/* Target RPM */}
          <View style={styles.row}>
            <Text style={styles.label}>Outlet water quality</Text>
            <View style={styles.valueRow}>
              <Image
                source={require('../../../assets/waterflow-black.png')}
                style={styles.icon}
              />
              <Text style={styles.value}>20</Text>
              <Text style={styles.unit}>NTU</Text>
            </View>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Filtration efficiency</Text>
            <View style={styles.valueRow}>
              <Image
                source={require('../../../assets/sand-icon.png')}
                style={styles.icon}
              />
              <Text style={styles.value}>95</Text>
              <Text style={styles.unit}>%</Text>
            </View>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Pressure drop across filter</Text>
            <View style={styles.valueRow}>
              <Image
                source={require('../../../assets/clock-icon-black.png')}
                style={styles.icon}
              />
              <Text style={styles.value}>5</Text>
              <Text style={styles.unit}>PSI</Text>
            </View>
          </View>

          {/* Set Target RPM Button */}

          <View style={styles.checkboxContainer}>
            <TouchableOpacity
              style={[
                styles.customCheckbox,
                {backgroundColor: exportReport ? '#2db56a' : '#78788052'},
              ]}
              onPress={() => setExportReport(!exportReport)}>
              {exportReport && (
                <Image
                  source={require('../../../assets/tick-icon-black.png')}
                  style={styles.checkboxIcon}
                />
              )}
            </TouchableOpacity>
            <Text style={styles.checkboxLabel}>Auto-flush filter</Text>
          </View>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Flush duration</Text>
          <View style={styles.valueRow}>
            <Image
              source={require('../../../assets/clock-icon-black.png')}
              style={styles.icon}
            />
            <Text style={styles.value}>10</Text>
            <Text style={styles.unit}>minute</Text>
          </View>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Flush frequency</Text>
          <View style={styles.valueRow}>
            <Image
              source={require('../../../assets/clock-icon-black.png')}
              style={styles.icon}
            />
            <Text style={styles.value}>6</Text>
            <Text style={styles.unit}>hours</Text>
          </View>
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignSelf: 'flex-start',

            marginTop: 14,
          }}>
          <Image
            style={styles.uperIcon}
            source={require('../../../assets/uper-icon-new.png')}
          />
          <Text style={[styles.titleNew, {color: '#fff'}]}>
            Filter Media Control
          </Text>
          <View
            style={{
              height: 1,
              width: 120,
              marginTop: 10,
              marginLeft: 10,
              backgroundColor: '#545458A6',
            }}></View>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Media type</Text>
          <View style={styles.valueRow}>
            <Image
              source={require('../../../assets/sand-icon.png')}
              style={styles.icon}
            />
            <Text style={styles.unit}>Sand Filter</Text>
          </View>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Media replacement date</Text>
          <View style={styles.valueRow}>
            <Image
              source={require('../../../assets/calender-icon-w.png')}
              style={[styles.icon, {tintColor: '#EBEBF599'}]}
            />
            <Text style={styles.unit}>2024-02-01</Text>
          </View>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Next replacement date</Text>
          <View style={styles.valueRow}>
            <Image
              source={require('../../../assets/calender-icon-w.png')}
              style={[styles.icon, {tintColor: '#EBEBF599'}]}
            />
            <Text style={styles.unit}>2024-02-01</Text>
          </View>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Manual flush</Text>
          <View style={styles.valueRow}>
            <Text style={styles.value}>Initiate Manual Flush</Text>
          </View>
        </View>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: 14,
          }}>
          <Text style={styles.title}>Media cleaning mode</Text>
          <TouchableOpacity
            style={[styles.switchContainer, isEngineOn && styles.switchOn]}
            onPress={toggleSwitch}>
            <Animated.View
              style={[
                styles.switchCircle,
                {transform: [{translateX: switchTranslate}]},
              ]}
            />
          </TouchableOpacity>
        </View>
        <Text style={[styles.titleNew, {marginLeft: 0}]}>
          Media cleaning is turned off
        </Text>

        <View
          style={{
            flexDirection: 'row',
            alignSelf: 'flex-start',

            marginTop: 14,
          }}>
          <Image
            style={styles.uperIcon}
            source={require('../../../assets/uper-icon-new.png')}
          />
          <Text style={[styles.titleNew, {color: '#fff'}]}>
            Security & Safety Controls
          </Text>
          <View
            style={{
              height: 1,
              width: 120,
              marginTop: 10,
              marginLeft: 10,
              backgroundColor: '#545458A6',
            }}></View>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Status indicator</Text>

          <Text
            style={[
              styles.value,
              {color: '#2DB56A', fontSize: 16, fontWeight: '600'},
            ]}>
            Normal Operation
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Shutdown Filter Station</Text>
          <View style={[styles.valueRow, {justifyContent: 'center'}]}>
            <Text
              style={[
                styles.value,
                {textAlign: 'center', alignSelf: 'center'},
              ]}>
              Shutdown Now
            </Text>
          </View>
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: 14,
          }}>
          <Text style={styles.title}>Maintenance mode</Text>
          <TouchableOpacity
            style={[styles.switchContainer, isEngineOnAA && styles.switchOn]}
            onPress={toggleSwitchSecond}>
            <Animated.View
              style={[
                styles.switchCircle,
                {transform: [{translateX: switchTranslateAA}]},
              ]}
            />
          </TouchableOpacity>
        </View>
        <Text style={[styles.titleNew, {marginLeft: 0}]}>
          Maintenance mode deactivated.
        </Text>

        <View style={styles.BottomButtonView}>
          <HighlightedButtonComponent
            backgroundColor={'transparent'}
            borderRadius={6}
            borderColor={'#FF453A'}
            borderWidth={1}
            height={hp('5%')}
            width={wp('43%')}
            Buttontitle={'Discard Changes'}
            color={'#E43939'}
            fontSize={hp('2.2%')}
            fontWeight={'600'}
            textAlign={'center'}
            justifyContent={'center'}
            marginRight={wp('1%')}
          />

          <ButtonComponent
            backgroundColor={'#2DB56A'}
            borderRadius={6}
            borderColor={'#2DB56A'}
            borderWidth={0.6}
            height={hp('5%')}
            width={wp('43%')}
            Buttontitle={'Apply Settings'}
            color={'#000000'}
            fontSize={hp('2.2%')}
            fontWeight={'600'}
            textAlign={'center'}
            justifyContent={'center'}
            marginLeft={wp('1%')}
          />
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    padding: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 12,
  },
  valueRow: {
    flexDirection: 'row',
    backgroundColor: '#1c1c1f',
    height: hp('3.8%'),
    width: wp('41.7%'),
    borderRadius: 8,
    padding: 4,
    alignItems: 'center',
    paddingLeft: 10,
    position: 'absolute',
    right: -10,
  },
  label: {
    color: '#EBEBF599',
    fontSize: 14,
    fontWeight: '400',
  },
  value: {
    color: '#fff',
    fontSize: 14,
    marginLeft: 5,
  },
  unit: {
    color: '#fff',
    fontSize: 14,
    marginLeft: 5,
    opacity: 0.7,
  },
  active: {
    color: '#00ff00',
    fontWeight: 'bold',
  },
  icon: {
    width: 16,
    height: 16,
    marginRight: 5,
    resizeMode: 'contain',
  },
  dropdownIcon: {
    width: 18,
    height: 18,
    marginRight: 5,
    resizeMode: 'contain',
  },
  section: {
    marginTop: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  title: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
    // marginLeft: 10,
  },
  button: {
    flexDirection: 'row',
    backgroundColor: '#1c1c1f',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonIcon: {
    width: 18,
    height: 18,
    marginRight: 5,
    resizeMode: 'contain',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
  },
  customCheckbox: {
    marginRight: 8,
    height: 19,
    width: 19,
    borderRadius: 3,
    backgroundColor: '#78788052',
    justifyContent: 'center',
  },
  checkboxIcon: {
    width: 14,
    height: 14,
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  checkboxLabel: {
    color: 'white',
    fontSize: 16,
    fontWeight: '400',
  },
  checkboxText: {
    color: '#EBEBF599',
    fontSize: 14,
    fontWeight: '400',
    marginLeft: 28,
  },
  titleNew: {
    color: '#EBEBF599',
    fontSize: 14,
    fontWeight: '400',
    marginLeft: 10,
  },
  uperIcon: {
    height: 16,
    width: 16,
    resizeMode: 'contain',
    marginLeft: 1,
    marginTop: 1,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    height: hp('6%'),
    width: wp('43%'),
    borderRadius: 10,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#EBEBF54D',
  },
  selectedOption: {
    borderColor: '#2DB56A',
  },
  radioContainer: {
    marginLeft: 10,
  },
  radioOuterCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#EBEBF54D',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioInnerCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: 'transparent',
  },
  radioSelectedOuter: {
    borderColor: '#2DB56A',
  },
  radioSelectedInner: {
    backgroundColor: '#2DB56A',
  },
  optionText: {
    color: 'white',
    fontSize: 14,
    marginLeft: 16,
  },
  switchContainer: {
    width: 50,
    height: 28,
    borderRadius: 18,
    backgroundColor: '#444',
    justifyContent: 'center',
    // padding: 1,
    marginRight: 10,
  },
  switchCircle: {
    width: 26,
    height: 26,
    borderRadius: 100,
    backgroundColor: '#fff',
  },
  switchOn: {
    backgroundColor: '#2db56a',
  },
  BottomButtonView: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: hp('4.1%'),
  },
});

export default FilterControl;
