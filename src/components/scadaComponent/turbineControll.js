import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  TextInput,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useSelector } from 'react-redux';
import ButtonComponent from '../elements/buttonComponent';
import sendDataToBroker from '../mqtt/mqttSendData';
import HighlightedButtonComponent from '../elements/highlightedButton';
const TurbineControl = ({ onDiscardButton, onSaveButton }) => {
  const mqttData = useSelector(state => state.mqtt);
  const selectedPump = useSelector(state => state.selectedPump.pump);

  const [isLastSentDataEmpty, setIsLastSentDataEmpty] = useState({});
  const [pumpSwitch, setPumpSwitch] = useState(false);
  const [requiredPressure, setRequiredPressure] = useState(0);

  const sendData = {
    Id: `P${selectedPump.Id}`,
    moduleType: 1,
    status: pumpSwitch,
    pressure: parseInt(requiredPressure),
  };

  const pumpMQTTData = mqttData[`vfd/${selectedPump.Id}/data`] || {};

  const getLastSentData = () => {
    const lastSentData = mqttData[`vfd/${selectedPump?.Id}`] || null;
    if (lastSentData != undefined && lastSentData?.status != pumpSwitch) {
      setPumpSwitch(lastSentData.status);
    }
    if (
      lastSentData != undefined &&
      lastSentData?.pressure != requiredPressure
    ) {
      setRequiredPressure(lastSentData.pressure);
    }
    setIsLastSentDataEmpty(lastSentData);
  };
  const isObjectEmpty = obj => Object.keys(obj).length === 0;
  useEffect(() => {
    if (isLastSentDataEmpty != null && isObjectEmpty(isLastSentDataEmpty)) {
      const interval = setInterval(() => {
        getLastSentData();
      }, 300);
      return () => clearInterval(interval);
    }
  }, [isLastSentDataEmpty]);

  const sendDataToGateway = () => {
    sendDataToBroker(sendData, `vfd/${selectedPump?.Id}`);
  };

  const applySettings = () => {
    sendDataToGateway();
    onSaveButton({
      type: 'Success',
      message: 'Signal successfully sent to the gateway.',
    });
  };
  const discardChanges = () => {
    getLastSentData();
    onDiscardButton({
      type: 'Success',
      message: 'Changes have been discarded successfully.',
    });
  };

  return (
    <>
      <View style={styles.container}>
        <View
          style={{
            flexDirection: 'row',
            alignSelf: 'flex-start',
          }}>
          <Image
            style={styles.uperIcon}
            source={require('../../../assets/uper-icon-new.png')}
          />
          <Text style={[styles.titleNew, { color: '#fff' }]}>
            Water Pressure Monitoring
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Waterflow</Text>
          <View style={[styles.valueRow, { opacity: 0.7 }]}>
            <Image
              source={require('../../../assets/waterflow-blackA.png')}
              style={styles.icon}
            />
            <TextInput
              style={[styles.input]}
              keyboardType="numeric"
              maxLength={4}
              editable={false}>
              {pumpMQTTData?.waterFlow ? pumpMQTTData?.waterFlow : 0}
            </TextInput>
            <Text style={[styles.unit, { marginLeft: wp('7%') }]}>LTR</Text>
          </View>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Current pressure</Text>
          <View style={[styles.valueRow, { opacity: 0.7 }]}>
            <Image
              source={require('../../../assets/waterflow-blackA.png')}
              style={styles.icon}
            />
            <TextInput
              style={[styles.input]}
              keyboardType="numeric"
              maxLength={4}
              editable={false}>
              {pumpMQTTData?.pressure ? pumpMQTTData?.pressure : 0}
            </TextInput>
            <Text style={[styles.unit, { marginLeft: wp('7%') }]}>PSI</Text>
          </View>
        </View>



        <View style={styles.row}>
          <Text style={styles.label}>Target pressure</Text>
          <View style={styles.valueRow}>
            <Image
              source={require('../../../assets/waterflow-blackA.png')}
              style={styles.icon}
            />
            <TextInput
              style={[styles.unit, styles.input]}
              placeholderTextColor={'#fff'}
              onChangeText={e => {
                setRequiredPressure(e);
              }}
              keyboardType="numeric"
              maxLength={4}>
              {requiredPressure}
            </TextInput>
            <Text style={[styles.unit, { marginLeft: wp('7%') }]}>PSI</Text>
          </View>
        </View>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: 14,
          }}>
          <Text style={[styles.title, { marginLeft: 0 }]}>Block Irrigation</Text>
          <TouchableOpacity
            style={[styles.switchContainer, pumpSwitch && styles.switchOn]}
            onPress={() => setPumpSwitch(!pumpSwitch)}>
            <View
              style={[
                styles.switchKnob,
                pumpSwitch ? styles.knobOn : styles.knobOff,
              ]}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Block status</Text>
          <Text
            style={[
              styles.value,
              {
                color: pumpMQTTData.status ? '#2DB56A' : '#FF453A',
                fontSize: 16,
                fontWeight: '600',
              },
            ]}>
            {pumpMQTTData.status ? 'Running' : 'Stopped'}
          </Text>
        </View>
        <View style={styles.BottomButtonView}>
          <HighlightedButtonComponent
            onPress={discardChanges}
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
            onPress={applySettings}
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
    // marginBottom: 15,
    marginVertical: 12,
    // marginTop:10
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
    // opacity: 0.7,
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
    tintColor: '#EBEBF599',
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
    marginLeft: 10,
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
    marginRight: 10,
  },
  switchOn: {
    backgroundColor: '#2db56a',
  },
  switchKnob: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#fff',
  },
  knobOff: {
    marginLeft: 2,
  },
  knobOn: {
    marginLeft: 24,
  },
  BottomButtonView: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: hp('4.1%'),
  },
  input: {
    width: wp('15%'), // Adjust width as needed
    padding: 0,
    marginLeft: 5,
    color: '#fff',
  },
});

export default TurbineControl;
