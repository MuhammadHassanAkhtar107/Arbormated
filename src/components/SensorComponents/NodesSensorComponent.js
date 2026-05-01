import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useNavigation} from '@react-navigation/native';

import MapViewComponent from '../MapViewComponent';
const NodesSensor = ({handlePress}) => {
  const [selectedIcon, setSelectedIcon] = useState(false);
  const [selectedIcon2, setSelectedIcon2] = useState(false);
  const [selectedIcon3, setSelectedIcon3] = useState(false);
  const navigation = useNavigation();
  const ToggleIcon = () => {
    setSelectedIcon(!selectedIcon);
  };
  const ToggleIcon2 = () => {
    setSelectedIcon2(!selectedIcon2);
  };
  const ToggleIcon3 = () => {
    setSelectedIcon3(!selectedIcon3);
  };
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <MapViewComponent />
      <TouchableOpacity style={styles.imagebackUpperData} onPress={ToggleIcon}>
        <Image
          source={
            selectedIcon
              ? require('../../../assets/ActiveDeviceIconRed.png')
              : require('../../../assets/ActiveDeviceIconGreen.png')
          }
          style={styles.ActiveDeciveIconStyle}
        />
        <Text style={styles.avgTextStyle}>GW{'\n'}002</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.imagebackUpperData2}
        onPress={ToggleIcon2}>
        <Image
          source={
            selectedIcon2
              ? require('../../../assets/ActiveDeviceIconGreen.png')
              : require('../../../assets/ActiveDeviceIconRed.png')
          }
          style={styles.ActiveDeciveIconStyle}
        />
        <Text style={styles.avgTextStyle}>Gw{'\n'}001</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.imagebackUpperData4}
        onPress={ToggleIcon3}>
        <Image
          source={
            selectedIcon3
              ? require('../../../assets/ActiveDeviceIconGreen.png')
              : require('../../../assets/ActiveDeviceIconRed.png')
          }
          style={styles.ActiveDeciveIconStyle}
        />
        <Text style={styles.avgTextStyle}>GW{'\n'}003</Text>
      </TouchableOpacity>
      <View style={styles.imagebackUpperData3}>
        <Text style={styles.circleText}>12</Text>
        <Text style={styles.circleText2}>Devices</Text>
      </View>
      <View style={styles.imagebackUpperData5}>
        <Text style={styles.circleText}>12</Text>
        <Text style={styles.circleText2}>Devices</Text>
      </View>
      <View style={styles.LowerImageBackgroundView}>
        <View style={styles.LowerInnerView}>
          <Image
            source={require('../../../assets/SensorWhite.png')}
            style={styles.ActiveDeciveIconStyle}
          />
          <Text style={styles.totalOnlineText}>21 Total</Text>
        </View>
        <View
          style={[
            styles.LowerInnerView,
            {borderColor: 'rgba(45, 181, 106, 1)'},
          ]}>
          <Image
            source={require('../../../assets/ActiveDeviceIconGreen.png')}
            style={styles.ActiveDeciveIconStyle}
          />
          <Text
            style={[styles.totalOnlineText, {color: 'rgba(45, 181, 106, 1)'}]}>
            18 online
          </Text>
        </View>
        <View
          style={[
            styles.LowerInnerView,
            {borderColor: 'rgba(255, 69, 58, 1)'},
          ]}>
          <Image
            source={require('../../../assets/ActiveDeviceIconRed.png')}
            style={styles.ActiveDeciveIconStyle}
          />
          <Text
            style={[styles.totalOnlineText, {color: 'rgba(255, 69, 58, 1)'}]}>
            4 Offline
          </Text>
        </View>
      </View>
      <View style={styles.rowViewStyle}>
        <Text style={styles.sortText}>Sort by</Text>
        <TouchableOpacity style={styles.selectDateDropDown}>
          <Text style={styles.Datetext}>Type: Soil Moisture</Text>
          <Image
            source={require('../../../assets/drowpDownImg.png')}
            style={styles.drowpdownimg}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.UpDownArrowView}>
          <Image
            source={require('../../../assets/UpBlackArrow.png')}
            style={styles.updownArrowImg}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.UpDownArrowView2}>
          <Image
            source={require('../../../assets/DownWhiteArrow.png')}
            style={styles.updownArrowImg}
          />
        </TouchableOpacity>
      </View>
      <TouchableOpacity
        onPress={() => navigation.navigate('nodesensordetails')}
        style={[styles.Gateway1, {marginTop: hp('2%')}]}>
        <View>
          <Image
            source={require('../../../assets/ActiveDeviceIconGreen.png')}
            style={styles.gatewayImageleft}
          />
          <Text style={styles.onlineOfflineText}>Online</Text>
        </View>
        <View>
          <View style={styles.innerrightview}>
            <Text style={styles.GWTextsStyle}>ND-101</Text>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={styles.rightSideTopSignal}>Full 100%</Text>
              <Image
                source={require('../../../assets/BatteryIconGreen.png')}
                style={styles.rightTopSignalImg}
              />
            </View>
          </View>
          <Text style={styles.pumpstationtext}>
            Field B, Block Station 1 (BS-001)
          </Text>
          <Text style={[styles.valuestationtext, {marginTop: hp('1%')}]}>
            35.6895° N, 139.6917° E
          </Text>
          <View style={styles.ConnectNodeView}>
            <Text style={styles.valuestationtext}>Sensor Type</Text>
            <Image
              source={require('../../../assets/SensorWhite.png')}
              style={styles.ActiveDeciveIconStyle2}
            />
            <Text style={styles.valuestationtext}>Soil Moisture 47%</Text>
          </View>

          <View style={[styles.ConnectNodeView, {marginTop: hp('1%')}]}>
            <Image
              source={require('../../../assets/RefreshLoaderWhite.png')}
              style={styles.refreshloader}
            />
            <Text style={styles.rightSideTopSignal}>30 Seconds ago</Text>
          </View>
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.Gateway1}
        onPress={() => navigation.navigate('nodesensordetails')}>
        <View>
          <Image
            source={require('../../../assets/ActiveDeviceIconRed.png')}
            style={styles.gatewayImageleft}
          />
          <Text style={styles.onlineOfflineText}>Offline</Text>
        </View>
        <View>
          <View style={styles.innerrightview}>
            <Text style={styles.GWTextsStyle}>ND-204</Text>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={styles.rightSideTopSignal}>No power</Text>
              <Image
                source={require('../../../assets/BatteryIconRed.png')}
                style={styles.rightTopSignalImg}
              />
            </View>
          </View>
          <Text style={styles.pumpstationtext}>
            Weather Station SW (WS-001)
          </Text>
          <Text style={[styles.valuestationtext, {marginTop: hp('1%')}]}>
            46.5662° N, 122.1234° E
          </Text>
          <View style={styles.ConnectNodeView}>
            <Text style={styles.valuestationtext}>Sensor Type</Text>
            <Image
              source={require('../../../assets/SensorWhite.png')}
              style={styles.ActiveDeciveIconStyle2}
            />
            <Text style={styles.valuestationtext}>Soil Moisture 0%</Text>
          </View>
          <View style={[styles.ConnectNodeView, {marginTop: hp('1%')}]}>
            <Image
              source={require('../../../assets/RefreshLoaderWhite.png')}
              style={styles.refreshloader}
            />
            <Text style={styles.rightSideTopSignal}>3 Weeks ago</Text>
          </View>
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.Gateway1}
        onPress={() => navigation.navigate('nodesensordetails')}>
        <View>
          <Image
            source={require('../../../assets/ActiveDeviceIconGreen.png')}
            style={styles.gatewayImageleft}
          />
          <Text style={styles.onlineOfflineText}>Online</Text>
        </View>
        <View>
          <View style={styles.innerrightview}>
            <Text style={styles.GWTextsStyle}>ND-303</Text>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={styles.rightSideTopSignal}>Low 20%</Text>
              <Image
                source={require('../../../assets/BatteryIconYellow.png')}
                style={styles.rightTopSignalImg}
              />
            </View>
          </View>
          <Text style={styles.pumpstationtext}>Turbine Station 1 (TS-001)</Text>
          <Text style={[styles.valuestationtext, {marginTop: hp('1%')}]}>
            15.5893° N, 256.2310° E
          </Text>
          <View style={styles.ConnectNodeView}>
            <Text style={styles.valuestationtext}>Sensor Type</Text>
            <Image
              source={require('../../../assets/SensorWhite.png')}
              style={styles.ActiveDeciveIconStyle2}
            />
            <Text style={styles.valuestationtext}>Soil Temp. 20°C</Text>
          </View>
          <View style={[styles.ConnectNodeView, {marginTop: hp('1%')}]}>
            <Image
              source={require('../../../assets/RefreshLoaderWhite.png')}
              style={styles.refreshloader}
            />
            <Text style={styles.rightSideTopSignal}>1 minutes ago</Text>
          </View>
        </View>
      </TouchableOpacity>
      <View style={{height: hp('10%')}} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: wp('90%'),
    marginTop: hp('2%'),
  },
  ImageBackgroundStyle: {
    width: wp('105%'),
    height: hp('20%'),
    marginLeft: -wp('7.5%'),
    backgroundColor: 'transparent',
    position: 'absolute',
  },
  ActiveDeciveIconStyle: {
    width: wp('5%'),
    height: hp('3%'),
    resizeMode: 'contain',
  },
  imagebackUpperData: {
    position: 'absolute',
    marginTop: hp('12%'),
    marginLeft: wp('25%'),
    alignItems: 'center',
  },
  imagebackUpperData2: {
    position: 'absolute',
    marginTop: hp('3%'),
    marginLeft: wp('45%'),
    alignItems: 'center',
  },
  imagebackUpperData3: {
    position: 'absolute',
    marginTop: hp('3%'),
    marginLeft: wp('12%'),
    alignItems: 'center',
    width: wp('13%'),
    height: hp('6%'),
    borderRadius: wp('20%'),
    borderWidth: 1,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EBEBF54D',
  },
  imagebackUpperData4: {
    position: 'absolute',
    marginTop: hp('10%'),
    marginLeft: wp('70%'),
    alignItems: 'center',
  },
  imagebackUpperData5: {
    position: 'absolute',
    marginTop: hp('13%'),
    marginLeft: wp('50%'),
    alignItems: 'center',
    width: wp('13%'),
    height: hp('6%'),
    borderRadius: wp('20%'),
    borderWidth: 1,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EBEBF54D',
  },
  avgTextStyle: {
    fontSize: wp('2.8%'),
    color: 'rgba(235, 235, 245, 0.6)',
    textAlign: 'center',
  },
  circleText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#fff',
    textAlign: 'center',
  },
  circleText2: {
    fontSize: 6,
    fontWeight: '500',
    color: '#fff',
    textAlign: 'center',
  },
  LowerImageBackgroundView: {
    flexDirection: 'row',
    width: wp('90%'),
    justifyContent: 'space-between',
    marginTop: hp('2%'),
  },
  LowerInnerView: {
    height: hp('5%'),
    paddingHorizontal: wp('3.5%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderRadius: wp('2%'),
    borderColor: 'rgba(84, 84, 88, 0.65)',
    borderWidth: 1,
    alignItems: 'center',
  },
  totalOnlineText: {
    fontSize: wp('3.9%'),
    fontWeight: '600',
    color: '#fff',
    marginLeft: wp('1%'),
  },
  rowViewStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: hp('2%'),
  },
  sortText: {
    fontSize: wp('3.9%'),
    color: 'rgba(235, 235, 245, 0.6)',
  },
  selectDateDropDown: {
    width: wp('55%'),
    height: hp('4.3%'),
    borderRadius: 10,
    borderColor: '#EBEBF54D',
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp('4%'),
    alignItems: 'center',
  },
  Datetext: {
    fontSize: wp('3.4%'),
    color: '#fff',
  },
  UpDownArrowView: {
    width: wp('9%'),
    height: hp('4.3%'),
    borderRadius: wp('2%'),
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  updownArrowImg: {
    width: wp('3%'),
    height: hp('1.5%'),
    resizeMode: 'contain',
  },
  UpDownArrowView2: {
    width: wp('9%'),
    height: hp('4.3%'),
    borderRadius: wp('2%'),
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: 'rgba(235, 235, 245, 0.3)',
    borderWidth: 1,
  },
  Gateway1: {
    width: wp('90%'),
    backgroundColor: 'rgba(118, 118, 128, 0.24)',
    borderRadius: wp('3%'),
    marginTop: hp('1%'),
    flexDirection: 'row',
    paddingHorizontal: wp('4%'),
    paddingVertical: wp('5%'),
    justifyContent: 'space-between',
  },
  gatewayImageleft: {
    width: wp('11%'),
    height: hp('3.8%'),
    resizeMode: 'contain',
  },
  onlineOfflineText: {
    fontSize: wp('2.8%'),
    color: 'rgba(235, 235, 245, 0.6)',
    textAlign: 'center',
    marginTop: hp('1%'),
  },
  innerrightview: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: wp('66%'),
  },
  GWTextsStyle: {
    fontSize: wp('4.4%'),
    color: '#fff',
    fontWeight: '600',
  },
  rightSideTopSignal: {
    fontSize: wp('3.9%'),
    color: 'rgba(235, 235, 245, 0.6)',
    marginRight: wp('2%'),
  },
  rightTopSignalImg: {
    width: wp('3%'),
    height: hp('1.4%'),
    resizeMode: 'contain',
  },
  ActiveDeciveIconStyle2: {
    width: wp('4%'),
    height: hp('2%'),
    resizeMode: 'contain',
    marginHorizontal: wp('1%'),
  },
  ConnectNodeView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pumpstationtext: {
    fontSize: wp('3.9%'),
    color: '#fff',
    fontWeight: '600',
  },
  valuestationtext: {
    fontSize: wp('3.9%'),
    color: '#fff',
  },
  refreshloader: {
    width: wp('3%'),
    height: hp('2%'),
    resizeMode: 'contain',
    marginRight: wp('2%'),
  },
});
export default NodesSensor;
