import React, {useState} from 'react';
import {
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import WeatherCircle from '../weatherHistory/WeatherCircleComponent';
import {Animated} from 'react-native';
import ButtonComponent from '../buttonComponent';

const GatewayDetailComponent = ({OpenLogDigestionComponent2}) => {
  const [circleChart, setCircleChart] = useState(95);
  const [isChecked, setIsChecked] = useState(false);
  const [isCheckedbox, setIsCheckedbox] = useState(false);
  const [isCheckedbox2, setIsCheckedbox2] = useState(false);
  const [isCheckedbox3, setIsCheckedbox3] = useState(false);
  const [isCheckedbox4, setIsCheckedbox4] = useState(false);
  const [isOpenModal, setIsOpenModal] = useState(false);
  const translateX = new Animated.Value(isChecked ? 20 : 0);
  const openAddNewRuleModal = () => {
    setIsOpenModal(true);
  };
  const CloseAddNewRuleModal = () => {
    setIsOpenModal(false);
  };
  const toggleCheckBox = () => {
    Animated.timing(translateX, {
      toValue: isChecked ? 0 : 20,
      duration: 200,
      useNativeDriver: false,
    }).start();
    setIsChecked(!isChecked);
  };
  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.ScrollViewcontainer}>
        <View style={styles.FirstGatewayView}>
          <Text style={styles.gatewaytext}>Gateway Name</Text>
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
        <Text style={styles.DetailedSensorName}>GW-002</Text>
        <View style={[styles.rowContainer, {marginTop: hp('3%')}]}>
          <Text style={styles.droopdownleftText}>Location</Text>
          <Text style={styles.droopdownrightText}>Block Station 2</Text>
        </View>
        <View style={styles.ViewLineStyle} />
        <View style={styles.rowContainer}>
          <Text style={styles.droopdownleftText}>Coordinate</Text>
          <Text style={styles.droopdownrightText}>35.6895° N, 139.6917° E</Text>
        </View>
        <View style={styles.ViewLineStyle} />
        <View style={styles.rowContainer}>
          <Text style={styles.droopdownleftText}>Gateway serial number</Text>
          <Text style={styles.droopdownrightText}>GW-002-00123</Text>
        </View>
        <View style={styles.ViewLineStyle} />
        <View style={styles.rowContainer}>
          <Text style={styles.droopdownleftText}>Activation date</Text>
          <Text style={styles.droopdownrightText}>12 Jan 2024</Text>
        </View>
        <View style={styles.ViewLineStyle} />
        <Text style={styles.ConnectNetworkText}>
          Connectivity & Network Details
        </Text>
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <View style={styles.ConnectNetworkView}>
            <Image
              source={require('../../../assets/YellowSignal.png')}
              style={styles.yellowsignalImage}
            />
            <View style={styles.secondViewInnerBox}>
              <Text style={styles.innertopText}>Signal str.</Text>
              <Text style={styles.innerBottomText}>Moderate connection</Text>
            </View>
          </View>
          <View style={styles.ConnectNetworkView}>
            <WeatherCircle
              value={circleChart}
              label="Good"
              color="rgba(45, 181, 106, 1)"
              unit="%"
              x="50"
              width={'55'}
              height={'56'}
            />
            <View style={styles.secondViewInnerBox}>
              <Text style={styles.innertopText}>Uptime</Text>
              <Text style={styles.innerBottomText}>5 days{'\n'}12 hours</Text>
            </View>
          </View>
        </View>
        <View style={[styles.rowContainer, {marginTop: hp('3%')}]}>
          <Text style={styles.droopdownleftText}>Network type</Text>
          <Text style={styles.droopdownrightText}>LoRaWAN 915 MHz</Text>
        </View>
        <View style={styles.ViewLineStyle} />
        <View style={styles.rowContainer}>
          <Text style={styles.droopdownleftText}>IP address</Text>
          <Text style={styles.droopdownrightText}>192.168.1.100</Text>
        </View>
        <View style={styles.ViewLineStyle} />
        <View style={styles.rowContainer}>
          <Text style={styles.droopdownleftText}>DevEUI</Text>
          <Text style={styles.droopdownrightText}>A1-B2-C3-D4-E5-F6-G7-H8</Text>
        </View>
        <View style={styles.ViewLineStyle} />
        <View style={styles.rowContainer}>
          <Text style={styles.droopdownleftText}>Firmware version</Text>
          <Text style={styles.droopdownrightText}>v2.3.1</Text>
        </View>
        <View style={styles.ViewLineStyle} />
        <View style={styles.rowContainer}>
          <Text style={styles.droopdownleftText}>Last sync</Text>
          <Text style={styles.droopdownrightText}>5 minutes ago</Text>
        </View>
        <View style={styles.ViewLineStyle} />
        <Text style={styles.ConnectNetworkText}>Connected Nodes</Text>
        <View style={styles.rowContainer}>
          <Text style={styles.droopdownleftText}>Total connected</Text>
          <Text style={styles.droopdownrightText}>5 Nodes Connected</Text>
        </View>
        <View style={styles.totalConnecctedView}>
          <View style={styles.rowContainer1}>
            <Text style={styles.droopdownrightText}>ND-101 Temperature</Text>
            <Text style={styles.droopdownrightText}>Battery / Recieved</Text>
          </View>
          <View style={styles.ViewLineStyle} />
          <View style={styles.rowContainer1}>
            <View style={styles.colorCircle} />
            <Text style={styles.droopdownrightText}>ND-101 Temperature</Text>
            <Text style={styles.droopdownleftText}>84%</Text>
            <Text style={styles.droopdownrightText}>10m ago</Text>
          </View>
          <View style={styles.ViewLineStyle} />
          <View style={styles.rowContainer1}>
            <View style={styles.colorCircle} />
            <Text style={styles.droopdownrightText}>ND-103 Soil Moisture</Text>
            <Text style={styles.droopdownleftText}>77%</Text>
            <Text style={styles.droopdownrightText}>5s ago</Text>
          </View>
          <View style={styles.ViewLineStyle} />
          <View style={styles.rowContainer1}>
            <View style={styles.colorCircle} />
            <Text style={styles.droopdownrightText}>ND-107 Water Pressure</Text>
            <Text style={styles.droopdownleftText}>53%</Text>
            <Text style={styles.droopdownrightText}>13h ago</Text>
          </View>
          <View style={styles.ViewLineStyle} />
          <View style={styles.rowContainer1}>
            <View style={styles.colorCircle} />
            <Text style={styles.droopdownrightText}>ND-112 Temperature</Text>
            <Text style={styles.droopdownleftText}>94%</Text>
            <Text style={styles.droopdownrightText}>30s ago</Text>
          </View>
          <View style={styles.ViewLineStyle} />
          <View style={styles.rowContainer1}>
            <View
              style={[
                styles.colorCircle,
                {backgroundColor: 'rgba(255, 69, 58, 1)'},
              ]}
            />
            <Text style={styles.droopdownrightText}>
              ND-106 Soil Water Ten..
            </Text>
            <Text style={styles.droopdownleftText}>0%</Text>
            <Text style={styles.droopdownrightText}>1w ago</Text>
          </View>
        </View>
        <Text style={styles.ConnectNetworkText}>Automation & Alerts</Text>
        <View style={styles.GateWayRuleSetup}>
          <Image
            source={require('../../../assets/feedback-white.png')}
            style={styles.FeedBackImage}
          />
          <View style={[styles.moderateTextView, {marginLeft: wp('7%')}]}>
            <Text style={styles.innertopText}>Gateway Rule Setup</Text>
            <Text style={styles.innerBottomText1}>
              Rules added at the gateway level apply to all connected nodes
              unless a node has its own specific rule.
            </Text>
          </View>
        </View>
        <View style={styles.checkBoxView}>
          <TouchableOpacity
            onPress={toggleCheckBox}
            style={[
              styles.CheckBoxStyle,
              {
                backgroundColor: isChecked
                  ? 'rgba(45, 181, 106, 1)'
                  : 'rgba(120, 120, 128, 0.32)',
              },
            ]}
            activeOpacity={0.8}>
            <Animated.View
              style={[styles.circle, {transform: [{translateX}]}]}
            />
          </TouchableOpacity>
          <View style={styles.moderateTextView}>
            <View style={styles.BatteryLevelView}>
              <Text style={styles.innertopText}>Battery Level</Text>
              <Image
                source={require('../../../assets/DownArrow.png')}
                style={[styles.Arrowicon, {marginLeft: wp('8%')}]}
              />
              <Text style={styles.droopdownleftText}>20%</Text>
              <Image
                source={require('../../../assets/UpperArrow.png')}
                style={styles.Arrowicon}
              />
              <Text style={styles.droopdownleftText}>100%</Text>
              <TouchableOpacity>
                <Image
                  source={require('../../../assets/dots.png')}
                  style={styles.Arrowicon}
                />
              </TouchableOpacity>
            </View>
            <Text style={styles.innerBottomText1}>
              Send alert when nodes battery level falls below 20% and when
              battery fully charge.
            </Text>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={styles.innertopText}>Action</Text>
              <Image
                source={require('../../../assets/SeeMoreRightMoveArrow.png')}
                style={[styles.Arrowicon, {marginHorizontal: wp('2%')}]}
              />
              <Text style={styles.innertopText}>Send alert notification</Text>
            </View>
          </View>
        </View>
        <View style={styles.checkBoxView}>
          <TouchableOpacity
            onPress={toggleCheckBox}
            style={[
              styles.CheckBoxStyle,
              {
                backgroundColor: isChecked
                  ? 'rgba(45, 181, 106, 1)'
                  : 'rgba(120, 120, 128, 0.32)',
              },
            ]}
            activeOpacity={0.8}>
            <Animated.View
              style={[styles.circle, {transform: [{translateX}]}]}
            />
          </TouchableOpacity>
          <View style={styles.moderateTextView}>
            <View style={styles.BatteryLevelView}>
              <Text style={styles.innertopText}>Temperature</Text>
              <Image
                source={require('../../../assets/DownArrow.png')}
                style={[styles.Arrowicon, {marginLeft: wp('8%')}]}
              />
              <Text style={styles.droopdownleftText}>15°C</Text>
              <Image
                source={require('../../../assets/UpperArrow.png')}
                style={styles.Arrowicon}
              />
              <Text style={styles.droopdownleftText}>20°C</Text>
              <TouchableOpacity>
                <Image
                  source={require('../../../assets/dots.png')}
                  style={styles.Arrowicon}
                />
              </TouchableOpacity>
            </View>
            <Text style={styles.innerBottomText1}>
              Send alert when temperature falls below 15°C and when rises over
              30°C
            </Text>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={styles.innertopText}>Action</Text>
              <Image
                source={require('../../../assets/SeeMoreRightMoveArrow.png')}
                style={[styles.Arrowicon, {marginHorizontal: wp('2%')}]}
              />
              <Text style={styles.innertopText}>Send alert notification</Text>
            </View>
          </View>
        </View>
        <View style={styles.checkBoxView}>
          <TouchableOpacity
            onPress={toggleCheckBox}
            style={[
              styles.CheckBoxStyle,
              {
                backgroundColor: isChecked
                  ? 'rgba(45, 181, 106, 1)'
                  : 'rgba(120, 120, 128, 0.32)',
              },
            ]}
            activeOpacity={0.8}>
            <Animated.View
              style={[styles.circle, {transform: [{translateX}]}]}
            />
          </TouchableOpacity>
          <View style={styles.moderateTextView}>
            <View style={styles.BatteryLevelView}>
              <Text style={styles.innertopText}>Soil Moisture</Text>
              <Image
                source={require('../../../assets/DownArrow.png')}
                style={[styles.Arrowicon, {marginLeft: wp('8%')}]}
              />
              <Text style={styles.droopdownleftText}>30%</Text>
              <Image
                source={require('../../../assets/UpperArrow.png')}
                style={styles.Arrowicon}
              />
              <Text style={styles.droopdownleftText}>70%</Text>
              <TouchableOpacity>
                <Image
                  source={require('../../../assets/dots.png')}
                  style={styles.Arrowicon}
                />
              </TouchableOpacity>
            </View>
            <Text style={styles.innerBottomText1}>
              Turn on irrigation when soil moisture falls below 30% and Turn off
              when soil moisture rises over 70%.
            </Text>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={styles.innertopText}>Action</Text>
              <Image
                source={require('../../../assets/SeeMoreRightMoveArrow.png')}
                style={[styles.Arrowicon, {marginHorizontal: wp('2%')}]}
              />
              <Text style={styles.innertopText}>Trigger irrigation system</Text>
            </View>
          </View>
        </View>
        <ButtonComponent
          width={wp('90%')}
          borderRadius={wp('3%')}
          Buttontitle={'Add New Rule'}
          color={'#fff'}
          padding={10}
          marginTop={hp('3%')}
          fontSize={wp('3.9%')}
          icon={require('../../../assets/plus.png')}
          flexDirection={'row'}
          justifyContent={'center'}
          backgroundColor={'rgba(118, 118, 128, 0.24)'}
          onPress={() => openAddNewRuleModal()}
        />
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
          <Text style={styles.gatewaytext}>Reset network</Text>
          <ButtonComponent
            width={wp('45%')}
            borderRadius={wp('2%')}
            Buttontitle={'Reset'}
            color={'#fff'}
            padding={8}
            fontSize={wp('3.9%')}
            justifyContent={'center'}
            backgroundColor={'rgba(118, 118, 128, 0.24)'}
            textAlign={'center'}
          />
        </View>
        <View style={[styles.FirstGatewayView, {marginTop: hp('1%')}]}>
          <Text style={styles.gatewaytext}>View logs & diagnostics</Text>
          <ButtonComponent
            width={wp('45%')}
            borderRadius={wp('2%')}
            Buttontitle={'View Log'}
            color={'#fff'}
            padding={8}
            fontSize={wp('3.9%')}
            justifyContent={'center'}
            backgroundColor={'rgba(118, 118, 128, 0.24)'}
            flexDirection={'row'}
            iconImage={require('../../../assets/arrow-r-white.png')}
            onPress={OpenLogDigestionComponent2}
          />
        </View>
      </ScrollView>
      <View style={{height: hp('9%')}} />
      <Modal
        visible={isOpenModal}
        transparent={true}
        animationType="slide"
        onBackDropPress={CloseAddNewRuleModal}
        backdropOpacity={0.5}>
        <View style={styles.ModalView}>
          <View
            style={[
              styles.FirstGatewayView,
              {marginVertical: hp('2%'), alignItems: 'center'},
            ]}>
            <Image
              source={require('../../../assets/QuestionmarkGray.png')}
              style={styles.ModalTopImg}
            />
            <Text style={styles.innertopText}>Add Gateway Rule</Text>
            <TouchableOpacity onPress={() => CloseAddNewRuleModal()}>
              <Image
                source={require('../../../assets/cross-black.png')}
                style={styles.ModalTopImg}
              />
            </TouchableOpacity>
          </View>
          <View style={styles.GateWayRuleSetup}>
            <Image
              source={require('../../../assets/feedback-white.png')}
              style={styles.FeedBackImage}
            />
            <View style={[styles.moderateTextView, {marginLeft: wp('7%')}]}>
              <Text style={styles.innertopText}>Threshold Actions</Text>
              <Text style={styles.innerBottomText1}>
                The available actions will be determined by the selected sensor
                type. Select a sensor type to see the relevant actions.
              </Text>
            </View>
          </View>
          <View>
            <Text style={styles.connectednodetext}>Sensor Type</Text>
            <TouchableOpacity style={styles.connectednodeView}>
              <Text style={{fontSize: hp('2%'), color: '#fff'}}>
                Soil Moisture
              </Text>
              <Image
                source={require('../../../assets/DownIcon.png')}
                style={{
                  width: wp('3%'),
                  height: hp('3%'),
                  resizeMode: 'contain',
                }}
              />
            </TouchableOpacity>
            <View style={styles.FirstGatewayView}>
              <View>
                <Text style={styles.connectednodetext}>Below Threshold</Text>
                <View style={styles.connectednodeView1}>
                  <Image
                    source={require('../../../assets/DownArrow.png')}
                    style={[styles.Arrowicon, {marginRight: wp('2%')}]}
                  />
                  <Text style={{fontSize: hp('2%'), color: '#fff'}}>30</Text>
                </View>
              </View>
              <View>
                <Text style={styles.connectednodetext}>Over Threshold</Text>
                <View style={styles.connectednodeView1}>
                  <Image
                    source={require('../../../assets/UpperArrow.png')}
                    style={[styles.Arrowicon, {marginRight: wp('2%')}]}
                  />
                  <Text style={{fontSize: hp('2%'), color: '#fff'}}>70</Text>
                </View>
              </View>
            </View>
          </View>
          <Text style={[styles.connectednodetext, {width: wp('90%')}]}>
            Below Threshold Actions
          </Text>
          <View style={styles.modalBelowThreshod}>
            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity
                style={[styles.checkbox, isCheckedbox && styles.checked]}
                onPress={() => setIsCheckedbox(!isCheckedbox)}
                activeOpacity={0.7}>
                {isCheckedbox && (
                  <Image
                    source={require('../../../assets/BlackTick.png')}
                    style={styles.tickIcon}
                  />
                )}
              </TouchableOpacity>
              <Text style={[styles.droopdownrightText, {marginLeft: wp('2%')}]}>
                Send alert notification
              </Text>
            </View>
            <View style={{flexDirection: 'row', marginTop: hp('1.5%')}}>
              <TouchableOpacity
                style={[styles.checkbox, isCheckedbox2 && styles.checked]}
                onPress={() => setIsCheckedbox2(!isCheckedbox2)}
                activeOpacity={0.7}>
                {isCheckedbox2 && (
                  <Image
                    source={require('../../../assets/BlackTick.png')}
                    style={styles.tickIcon}
                  />
                )}
              </TouchableOpacity>
              <Text style={[styles.droopdownrightText, {marginLeft: wp('2%')}]}>
                Turn on irrigation system
              </Text>
            </View>
          </View>
          <Text style={[styles.connectednodetext, {width: wp('90%')}]}>
            Over Threshold Actions
          </Text>
          <View style={styles.modalBelowThreshod}>
            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity
                style={[styles.checkbox, isCheckedbox3 && styles.checked]}
                onPress={() => setIsCheckedbox3(!isCheckedbox3)}
                activeOpacity={0.7}>
                {isCheckedbox3 && (
                  <Image
                    source={require('../../../assets/BlackTick.png')}
                    style={styles.tickIcon}
                  />
                )}
              </TouchableOpacity>
              <Text style={[styles.droopdownrightText, {marginLeft: wp('2%')}]}>
                Send alert notification
              </Text>
            </View>
            <View style={{flexDirection: 'row', marginTop: hp('1.5%')}}>
              <TouchableOpacity
                style={[styles.checkbox, isCheckedbox4 && styles.checked]}
                onPress={() => setIsCheckedbox4(!isCheckedbox4)}
                activeOpacity={0.7}>
                {isCheckedbox4 && (
                  <Image
                    source={require('../../../assets/BlackTick.png')}
                    style={styles.tickIcon}
                  />
                )}
              </TouchableOpacity>
              <Text style={[styles.droopdownrightText, {marginLeft: wp('2%')}]}>
                Turn off irrigation system
              </Text>
            </View>
          </View>
          <View style={styles.btnstyles}>
            <ButtonComponent
              width={wp('43%')}
              padding={wp('3%')}
              color={'#FF453A'}
              Buttontitle={'Cancel'}
              borderColor={'#FF453f'}
              borderWidth={1}
              borderRadius={hp('1%')}
              textAlign={'center'}
              fontSize={hp('2%')}
              onPress={() => CloseAddNewRuleModal()}
            />
            <ButtonComponent
              width={wp('43%')}
              padding={wp('3%')}
              color={'#000'}
              Buttontitle={'Add Rule'}
              backgroundColor={'#2DB56A'}
              borderRadius={hp('1%')}
              textAlign={'center'}
              fontSize={hp('2%')}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: wp('100%'),
    alignItems: 'center',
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
  },
  rowContainer1: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: wp('82%'),
    marginVertical: hp('1%'),
  },
  colorCircle: {
    width: wp('2%'),
    height: hp('1%'),
    backgroundColor: 'rgba(45, 181, 106, 1)',
    borderRadius: wp('5%'),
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
  ModalView: {
    width: wp('100%'),
    height: hp('100%'),
    backgroundColor: 'rgba(28, 28, 30, 1)',
    borderTopLeftRadius: wp('4%'),
    borderTopRightRadius: wp('4%'),
    alignItems: 'center',
  },
  ModalTopImg: {
    width: wp('6%'),
    height: hp('4%'),
    resizeMode: 'contain',
  },
  connectednodeView: {
    width: wp('90%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#7676803D',
    padding: '3%',
    borderRadius: 7,
    marginTop: hp('1%'),
  },
  connectednodeView1: {
    width: wp('43%'),
    flexDirection: 'row',
    backgroundColor: '#7676803D',
    alignItems: 'center',
    paddingVertical: wp('3%'),
    paddingHorizontal: wp('4%'),
    borderRadius: 7,
    marginTop: hp('1%'),
  },
  connectednodetext: {
    fontSize: wp('3.9%'),
    color: '#fff',
    marginTop: hp('2%'),
    fontWeight: '600',
  },
  modalBelowThreshod: {
    width: wp('90%'),
    borderWidth: 1,
    borderColor: 'rgba(84, 84, 88, 0.65)',
    borderRadius: wp('3%'),
    paddingHorizontal: wp('4%'),
    paddingVertical: hp('2%'),
    marginTop: hp('1.5%'),
  },
  btnstyles: {
    width: wp('90%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp('2%'),
  },
  checkbox: {
    width: wp('5%'),
    height: hp('2.4%'),
    borderRadius: wp('0.5%'),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(120, 120, 128, 0.32)',
    marginRight: wp('2%'),
  },
  checked: {
    backgroundColor: 'rgba(45, 181, 106, 1)',
  },
  tickIcon: {
    width: wp('3%'),
    height: hp('2%'),
    resizeMode: 'contain',
  },
});
export default GatewayDetailComponent;
