// import {StyleSheet, Text, View} from 'react-native';
// import React from 'react';

// const LogAndDiagnosticSensor = () => {
//   return (
//     <View>
//       <Text>LogAndDiagnosticSensorScreen</Text>
//     </View>
//   );
// };

// const styles = StyleSheet.create({});
// export default LogAndDiagnosticSensor;
import {
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useNavigation} from '@react-navigation/native';
import {Animated} from 'react-native';
import ButtonComponent from '../../components/buttonComponent';
import HeaderComponent2 from '../../components/HeaderComponent2';

const LogAndDiagnosticSensor = ({SensorName,DeviceName}) => {
  const [selectedCheckbox, setSelectedCheckbox] = useState(null);

  const handleCheckboxPress = checkbox => {
    setSelectedCheckbox(selectedCheckbox === checkbox ? null : checkbox);
  };
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.ScrollViewcontainer}>
        <View style={styles.FirstGatewayView}>
          <Text style={styles.gatewaytext}>{SensorName}</Text>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Image
              source={require('../../../assets/GreenSignalIcon.png')}
              style={styles.signalIconStyle}
            />
            <Text
              style={[styles.gatewaytext, {color: 'rgba(45, 181, 106, 1)'}]}>
              Online
            </Text>
          </View>
        </View>
        <Text style={styles.DetailedSensorName}>{DeviceName}</Text>
        <Text style={styles.ConnectNetworkText}>Log Section</Text>

        <View style={styles.FirstGatewayView}>
          <TouchableOpacity
            style={[
              styles.checkbox,
              selectedCheckbox === 'all' && styles.checked,
            ]}
            onPress={() => handleCheckboxPress('all')}
            activeOpacity={0.7}>
            {selectedCheckbox === 'all' && (
              <Image
                source={require('../../../assets/BlackTick.png')}
                style={styles.tickIcon}
              />
            )}
          </TouchableOpacity>
          <Text style={styles.checkboxText}>All log</Text>

          <TouchableOpacity
            style={[
              styles.checkbox,
              selectedCheckbox === 'success' && styles.checked,
            ]}
            onPress={() => handleCheckboxPress('success')}
            activeOpacity={0.7}>
            {selectedCheckbox === 'success' && (
              <Image
                source={require('../../../assets/BlackTick.png')}
                style={styles.tickIcon}
              />
            )}
          </TouchableOpacity>
          <Text style={styles.checkboxText}>Success</Text>

          <TouchableOpacity
            style={[
              styles.checkbox,
              selectedCheckbox === 'warning' && styles.checked,
            ]}
            onPress={() => handleCheckboxPress('warning')}
            activeOpacity={0.7}>
            {selectedCheckbox === 'warning' && (
              <Image
                source={require('../../../assets/BlackTick.png')}
                style={styles.tickIcon}
              />
            )}
          </TouchableOpacity>
          <Text style={styles.checkboxText}>Warning</Text>

          <TouchableOpacity
            style={[
              styles.checkbox,
              selectedCheckbox === 'errors' && styles.checked,
            ]}
            onPress={() => handleCheckboxPress('errors')}
            activeOpacity={0.7}>
            {selectedCheckbox === 'errors' && (
              <Image
                source={require('../../../assets/BlackTick.png')}
                style={styles.tickIcon}
              />
            )}
          </TouchableOpacity>
          <Text style={styles.checkboxText}>Errors</Text>
        </View>

        <View style={styles.totalConnecctedView}>
          <View style={styles.rowContainer1}>
            <Text style={styles.LogSectionTable}>Details</Text>
            <Text style={[styles.LogSectionTable2, {color: '#fff'}]}>
              Event Type
            </Text>
            <Text style={styles.droopdownrightText}>Timestamp</Text>
          </View>
          <View style={styles.ViewLineStyle} />
          <View style={styles.rowContainer1}>
            <Text style={styles.LogSectionTable}>Data synced with Cloud</Text>
            <Text style={styles.LogSectionTable2}>Sync success</Text>
            <Text style={styles.LogSectionTable3}>09:22 AM</Text>
          </View>
          <View style={styles.ViewLineStyle} />
          <View style={styles.rowContainer1}>
            <Text style={styles.LogSectionTable}>Ping delay: 1200ms</Text>
            <Text style={styles.LogSectionTable2}>High latency</Text>
            <Text style={styles.LogSectionTable3}>08:05 AM</Text>
          </View>
          <View style={styles.ViewLineStyle} />
          <View style={styles.rowContainer1}>
            <Text style={styles.LogSectionTable}>
              5 packets lost from ND-303
            </Text>
            <Text style={styles.LogSectionTable2}>LoRa packet Drop</Text>
            <Text style={styles.LogSectionTable3}>07:44 AM</Text>
          </View>
          <View style={styles.ViewLineStyle} />
          <View style={styles.rowContainer1}>
            <Text style={styles.LogSectionTable}>
              Gateway restarted successfully
            </Text>
            <Text style={styles.LogSectionTable2}>Device restarted</Text>
            <Text style={styles.LogSectionTable3}>05:35 AM</Text>
          </View>
        </View>
        <ButtonComponent
          width={wp('90%')}
          borderRadius={wp('3%')}
          borderWidth={1}
          borderColor={'rgba(235, 235, 245, 0.3)'}
          Buttontitle={'Load More Log'}
          color={'#fff'}
          padding={10}
          marginTop={hp('2%')}
          fontSize={wp('3.9%')}
          iconImage={require('../../../assets/DownArrow.png')}
          flexDirection={'row'}
          justifyContent={'center'}
        />
        <Text style={styles.ConnectNetworkText}>Network & Connection</Text>
        <View style={styles.rowContainer}>
          <Text style={styles.droopdownleftText}>Signal strength</Text>
          <Text style={styles.droopdownrightText}>Stable (-55 dBm)</Text>
        </View>
        <View style={styles.ViewLineStyle} />
        <View style={styles.rowContainer}>
          <Text style={styles.droopdownleftText}>Latency</Text>
          <Text style={styles.droopdownrightText}>58ms</Text>
        </View>
        <View style={styles.ViewLineStyle} />
        <View style={styles.rowContainer}>
          <Text style={styles.droopdownleftText}>
            LoRaWAN packet success rate
          </Text>
          <Text style={styles.droopdownrightText}>97.8%</Text>
        </View>
        <View style={styles.ViewLineStyle} />
        <View style={styles.rowContainer}>
          <Text style={styles.droopdownleftText}>Connected nodes</Text>
          <Text style={styles.droopdownrightText}>5 active nodes</Text>
        </View>
        <View style={styles.ViewLineStyle} />

        <Text style={styles.ConnectNetworkText}>Device Performance</Text>
        <View style={styles.rowContainer}>
          <Text style={styles.droopdownleftText}>CPU usage</Text>
          <Text style={styles.droopdownrightText}>35%</Text>
        </View>
        <View style={styles.ViewLineStyle} />
        <View style={styles.rowContainer}>
          <Text style={styles.droopdownleftText}>RAM usage</Text>
          <Text style={styles.droopdownrightText}>512MB / 1GB</Text>
        </View>
        <View style={styles.ViewLineStyle} />

        <Text style={styles.ConnectNetworkText}>Actions & Controls</Text>
        <View style={[styles.FirstGatewayView, {marginTop: hp('1%')}]}>
          <Text style={styles.gatewaytext}>Reboot gateway</Text>
          <ButtonComponent
            width={wp('45%')}
            borderRadius={wp('2%')}
            Buttontitle={'Reboot'}
            color={'#fff'}
            padding={8}
            fontSize={wp('3.9%')}
            justifyContent={'center'}
            backgroundColor={'rgba(118, 118, 128, 0.24)'}
            textAlign={'center'}
          />
        </View>
        <View style={[styles.FirstGatewayView, {marginTop: hp('1%')}]}>
          <Text style={styles.gatewaytext}>Run diagnostics</Text>
          <ButtonComponent
            width={wp('45%')}
            borderRadius={wp('2%')}
            Buttontitle={'Diagnostics'}
            color={'#fff'}
            padding={8}
            fontSize={wp('3.9%')}
            justifyContent={'center'}
            backgroundColor={'rgba(118, 118, 128, 0.24)'}
            textAlign={'center'}
          />
        </View>
        <View style={[styles.FirstGatewayView, {marginTop: hp('1%')}]}>
          <Text style={styles.gatewaytext}>Download logs</Text>
          <ButtonComponent
            width={wp('45%')}
            borderRadius={wp('2%')}
            Buttontitle={'Download'}
            color={'#fff'}
            padding={8}
            fontSize={wp('3.9%')}
            justifyContent={'center'}
            backgroundColor={'rgba(118, 118, 128, 0.24)'}
            flexDirection={'row'}
          />
        </View>
      </ScrollView>
      <View style={{height: hp('9%')}} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: wp('100%'),
    alignItems: 'center',
    backgroundColor: '#000',
  },
  ScrollViewcontainer: {
    width: wp('90%'),
    marginTop: hp('2%'),
  },
  FirstGatewayView: {
    flexDirection: 'row',
    width: wp('90%'),
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  signalIconStyle: {
    width: wp('4%'),
    height: hp('3%'),
    resizeMode: 'contain',
    marginRight: wp('2%'),
  },
  gatewaytext: {
    fontSize: wp('4%'),
    color: 'rgba(235, 235, 245, 0.6)',
  },
  DetailedSensorName: {
    fontSize: wp('6.7%'),
    fontWeight: '600',
    color: '#fff',
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: wp('90%'),
    marginVertical: hp('1%'),
  },
  droopdownleftText: {
    color: 'rgba(235, 235, 245, 0.6)',
    fontSize: wp('3.9%'),
  },
  droopdownrightText: {
    color: '#fff',
    fontSize: wp('3.9%'),
  },
  ViewLineStyle: {
    width: wp('92%'),
    height: hp('0.2%'),
    backgroundColor: '#545458A6',
    marginVertical: hp('0.7%'),
  },
  ConnectNetworkText: {
    fontSize: wp('3.9%'),
    color: '#fff',
    fontWeight: '600',
    marginTop: hp('3%'),
    marginBottom: hp('2%'),
  },
  ConnectNetworkView: {
    width: wp('44%'),
    borderWidth: 1,
    borderColor: 'rgba(84, 84, 88, 0.65)',
    borderRadius: wp('3%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: wp('4%'),
    paddingVertical: hp('1.5%'),
  },
  yellowsignalImage: {
    width: wp('6%'),
    height: hp('4%'),
    resizeMode: 'contain',
    // marginRight: wp('2%'),
    marginLeft: wp('2%'),
  },
  secondViewInnerBox: {
    width: wp('18%'),
  },
  innertopText: {
    fontSize: wp('3.9%'),
    color: '#fff',
    fontWeight: '600',
  },
  innerBottomText: {
    fontSize: wp('3.2%'),
    color: 'rgba(235, 235, 245, 0.6)',
  },
  totalConnecctedView: {
    width: wp('90%'),
    borderWidth: 1,
    borderColor: 'rgba(84, 84, 88, 0.65)',
    borderRadius: wp('3%'),
    justifyContent: 'space-between',
    alignItems: 'center',
    // paddingHorizontal: wp('4%'),
    paddingVertical: hp('0.5%'),
    marginTop: hp('2%'),
  },
  rowContainer1: {
    flexDirection: 'row',
    alignItems: 'center',
    // justifyContent: 'space-between',
    width: wp('82%'),
    marginVertical: hp('1%'),
  },
  LogSectionTable: {
    width: wp('33%'),
    color: '#fff',
    fontSize: wp('3.9%'),
  },
  LogSectionTable2: {
    width: wp('28%'),
    color: 'rgba(235, 235, 245, 0.6)',
    fontSize: wp('3.9%'),
    marginLeft: wp('2%'),
  },
  LogSectionTable3: {
    width: wp('19%'),
    color: 'rgba(235, 235, 245, 0.6)',
    fontSize: wp('3.9%'),
    textAlign: 'right',
  },
  GateWayRuleSetup: {
    width: wp('90%'),
    backgroundColor: 'rgba(118, 118, 128, 0.24)',
    borderRadius: wp('3%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp('5%'),
    paddingVertical: hp('2%'),
  },
  moderateTextView: {
    width: wp('70%'),
  },
  FeedBackImage: {
    width: wp('8%'),
    height: hp('5%'),
    resizeMode: 'contain',
  },
  innerBottomText1: {
    fontSize: wp('4.1%'),
    color: 'rgba(235, 235, 245, 0.6)',
    lineHeight: hp('3%'),
  },
  checkBoxView: {
    width: wp('90%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp('2.5%'),
  },
  CheckBoxStyle: {
    width: wp('15%'),
    height: hp('4.2%'),
    borderRadius: wp('5%'),
    padding: wp('1%'),
    justifyContent: 'center',
  },
  circle: {
    width: wp('7.5%'),
    height: hp('3.6%'),
    borderRadius: wp('5%'),
    backgroundColor: 'white',
  },
  BatteryLevelView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  Arrowicon: {
    width: wp('4%'),
    height: hp('2%'),
    resizeMode: 'contain',
  },
  checkbox: {
    width: wp('5%'),
    height: hp('2.4%'),
    borderRadius: wp('0.5%'),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(120, 120, 128, 0.32)',
    // marginRight: wp('1%'),
  },
  checked: {
    backgroundColor: 'rgba(45, 181, 106, 1)',
  },
  tickIcon: {
    width: wp('3%'),
    height: hp('2%'),
    resizeMode: 'contain',
  },
  checkboxText: {
    color: 'rgba(235, 235, 245, 0.6)',
    fontSize: wp('3.3%'),
    marginRight: wp('2%'),
  },
});
export default LogAndDiagnosticSensor;
