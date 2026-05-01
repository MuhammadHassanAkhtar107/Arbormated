import React, {useState} from 'react';
import {
  Image,
  ImageBackground,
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
import {useNavigation} from '@react-navigation/native';
import LineChartComponent2 from '../LineChartComponent2';
import ButtonComponent from '../buttonComponent';
import ActiveAlertsCard from '../scadaComponent/cardDesign3';

import MqttSubscriber from '../mqttData';

const SensorOverviewComponent = ({
  OpenLogDigestionComponent,

  sesorsDataNew,
}) => {
  const navigation = useNavigation();
  const [isId, setIsId] = useState(null);
  const [gatewayId, setGatewayId] = useState(null);
  const [isSensorsData, setSensorsData] = useState([]);

  // State for expanded sensor items
  const [expandedItems, setExpandedItems] = useState({});

  const toggleItem = e => {
    setIsId(e.Id);
    setGatewayId(e.gatewayId);
    setExpandedItems(prev => ({
      ...prev,
      [e.Id]: !prev[e.Id],
    }));
  };

  return (
    <View>
      <MqttSubscriber
        topic={`gateway/${gatewayId}/sensor/${isId}/data`}
        onMessage={message => {
          try {
            const data = JSON.parse(message);

            setSensorsData(data);
          } catch (error) {}
        }}
      />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.frsttext}>Sensors & Gateway Summary</Text>
        <View
          style={{
            flexDirection: 'row',
            marginTop: hp('2%'),
            justifyContent: 'space-between',
          }}>
          <View style={styles.detailView1}>
            <Image
              source={require('../../../assets/SensorFooterGrayIcon.png')}
              style={styles.TempIconImg}
            />
            <Text style={styles.avgTextStyle}>Total Devices</Text>
            <Text style={styles.numbersTextStyle}>{sesorsDataNew.length}</Text>
            <Text style={styles.avgTextStyle}>Device</Text>
          </View>
          <View style={styles.detailView1}>
            <Image
              source={require('../../../assets/ActiveDeviceIcon.png')}
              style={styles.TempIconImg}
            />

            <Text style={styles.avgTextStyle}>Active Devices</Text>
            <Text style={styles.numbersTextStyle}>
              {sesorsDataNew.length - 1}
            </Text>
            <Text style={styles.avgTextStyle}>Online</Text>
          </View>
          <View style={[styles.detailView1, {borderColor: '#FF453A'}]}>
            <Image
              source={require('../../../assets/ActiveDeviceIconRed.png')}
              style={styles.TempIconImg}
            />
            <Text style={styles.avgTextStyle}>Offline Devices</Text>
            <Text style={[styles.numbersTextStyle, {color: '#FF453A'}]}>1</Text>
            <Text style={styles.avgTextStyle}>Offline</Text>
          </View>
        </View>
        <View
          style={{
            flexDirection: 'row',
            marginTop: hp('1%'),
            justifyContent: 'space-between',
          }}>
          <View style={styles.detailView1}>
            <Image
              source={require('../../../assets/RefreshLoaderWhite.png')}
              style={styles.TempIconImg}
            />

            <Text style={styles.avgTextStyle}>Last Sync</Text>
            <Text style={styles.numbersTextStyle}>5</Text>
            <Text style={styles.avgTextStyle}>Min Ago</Text>
          </View>
          <View
            style={[
              styles.detailView1,
              {borderColor: 'rgba(255, 214, 10, 1)'},
            ]}>
            <Image
              source={require('../../../assets/yellow-alert.png')}
              style={styles.TempIconImg}
            />

            <Text style={styles.avgTextStyle}>Active Alerts</Text>
            <Text
              style={[
                styles.numbersTextStyle,
                {color: 'rgba(255, 214, 10, 1)'},
              ]}>
              10
            </Text>
            <Text style={styles.avgTextStyle}>Alerts</Text>
          </View>
          <View
            style={[
              styles.detailView1,
              {borderColor: 'rgba(255, 214, 10, 1)'},
            ]}>
            <Image
              source={require('../../../assets/BatteryIconYellow.png')}
              style={styles.TempIconImg}
            />
            <Text style={styles.avgTextStyle}>Low Signal/Battery</Text>
            <Text
              style={[
                styles.numbersTextStyle,
                {color: 'rgba(255, 214, 10, 1)'},
              ]}>
              5
            </Text>
            <Text style={styles.avgTextStyle}>Devices</Text>
          </View>
        </View>
        <ImageBackground
          source={require('../../../assets/basemap-icon.png')}
          style={styles.ImageBackgroundStyle}
          resizeMode="cover"
        />
        <View style={styles.imagebackUpperData}>
          <Image
            source={require('../../../assets/ActiveDeviceIconGreen.png')}
            style={styles.ActiveDeciveIconStyle}
          />
          <Text style={styles.avgTextStyle}>Node{'\n'}001</Text>
        </View>
        <View style={styles.imagebackUpperData2}>
          <Image
            source={require('../../../assets/ActiveDeviceIconGreen.png')}
            style={styles.ActiveDeciveIconStyle}
          />
          <Text style={styles.avgTextStyle}>Node{'\n'}020</Text>
        </View>
        <View style={styles.imagebackUpperData3}>
          <Text style={styles.circleText}>12</Text>
          <Text style={styles.circleText2}>Devices</Text>
        </View>
        <View style={styles.imagebackUpperData4}>
          <Image
            source={require('../../../assets/SignalRedIcon.png')}
            style={styles.ActiveDeciveIconStyle}
          />
          <Text style={styles.avgTextStyle}>GW{'\n'}002</Text>
        </View>
        <LineChartComponent2 DropdownText={'Battery Level'} />

        <View style={styles.LiveViewStyle}>
          <Text style={styles.livetextStyle}>Live Data Feed</Text>
          <Text style={styles.RealTimetextStyle}>Real-time updates</Text>
        </View>

        {sesorsDataNew.map(sensor => (
          <View key={sensor.Id}>
            <TouchableOpacity
              style={styles.rowContainer}
              onPress={() => toggleItem(sensor)}>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <View
                  style={[
                    styles.GreendotsStyle,
                    {
                      backgroundColor:
                        sensor.Id % 2 === 0
                          ? 'rgba(45, 181, 106, 1)'
                          : 'rgba(255, 214, 10, 1)',
                    },
                  ]}
                />
                <Text style={styles.DropdownTextStyle}>{sensor.label}</Text>
              </View>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Text style={styles.DropdownTextStyle}>
                  {sensor.Id === 1
                    ? '10 seconds ago'
                    : sensor.Id === 2
                    ? '1 minute ago'
                    : sensor.Id === 3
                    ? '5 minutes ago'
                    : '5 hours ago'}
                </Text>
                <Image
                  source={require('../../../assets/keyboard_arrow_down.png')}
                  style={[
                    styles.imageGreater,
                    {
                      transform: [
                        {rotate: expandedItems[sensor.Id] ? '180deg' : '0deg'},
                      ],
                    },
                  ]}
                />
              </View>
            </TouchableOpacity>

            <View style={styles.ViewLineStyle} />
            {expandedItems[sensor.Id] && (
              <View style={styles.dropdowninnerstyle}>
                <TouchableOpacity style={styles.rowContainer}>
                  <Text style={styles.droopdownleftText}>Location</Text>
                  <Text style={styles.droopdownrightText}>
                    Block Station {sensor.Id}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.rowContainer}>
                  <Text style={styles.droopdownleftText}>Coordinate</Text>
                  <Text style={styles.droopdownrightText}>
                    {sensor.Id === 1 ? '35.6895° N, 139.6917° E' : 'N/A'}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.rowContainer}>
                  <Text style={styles.droopdownleftText}>Parameter</Text>
                  <Text style={styles.droopdownrightText}>
                    {sensor.Id % 2 === 0
                      ? 'Soil Moisture'
                      : 'Connection Status'}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.rowContainer}>
                  <Text style={styles.droopdownleftText}>Pressure</Text>
                  <Text style={styles.droopdownrightText}>
                    {!isSensorsData.pressure ? '0' : isSensorsData.pressure}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.rowContainer}>
                  <Text style={styles.droopdownleftText}>SoilMoisture</Text>
                  <Text style={styles.droopdownrightText}>
                    {!isSensorsData.soilMoisture
                      ? '0'
                      : isSensorsData.soilMoisture}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.rowContainer}>
                  <Text style={styles.droopdownleftText}>Temperature</Text>
                  <Text style={styles.droopdownrightText}>
                    {!isSensorsData.temperature
                      ? '0'
                      : isSensorsData.temperature}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.rowContainer}>
                  <Text style={styles.droopdownleftText}>Status</Text>
                  <Text
                    style={[
                      styles.droopdownrightText,
                      {
                        color:
                          sensor.Id % 2 === 0
                            ? 'rgba(45, 181, 106, 1)'
                            : 'rgba(255, 69, 58, 1)',
                      },
                    ]}>
                    {isSensorsData.status === '1' ? 'Normal' : 'Offline'}
                  </Text>
                </TouchableOpacity>
                <ButtonComponent
                  width={wp('90%')}
                  borderRadius={wp('3%')}
                  borderWidth={1}
                  borderColor={'rgba(235, 235, 245, 0.3)'}
                  Buttontitle={'See Detail'}
                  color={'#fff'}
                  padding={10}
                  marginTop={hp('2%')}
                  fontSize={wp('3.9%')}
                  iconImage={require('../../../assets/arrow-r-white.png')}
                  flexDirection={'row'}
                  justifyContent={'center'}
                />
              </View>
            )}
          </View>
        ))}

        <ButtonComponent
          width={wp('90%')}
          borderRadius={wp('2%')}
          Buttontitle={'View More'}
          color={'#fff'}
          padding={10}
          marginTop={hp('2%')}
          fontSize={wp('3.9%')}
          iconImage={require('../../../assets/arrow-r-white.png')}
          flexDirection={'row'}
          justifyContent={'center'}
          backgroundColor={'rgba(118, 118, 128, 0.24)'}
          onPress={OpenLogDigestionComponent}
        />
        <View style={styles.LiveViewStyle}>
          <Text style={styles.livetextStyle}>Active Alerts</Text>
          <Text style={styles.RealTimetextStyle}>Updated 30 seconds ago</Text>
        </View>

        <ActiveAlertsCard />

        <ButtonComponent
          width={wp('90%')}
          borderRadius={wp('2%')}
          Buttontitle={'View Notification'}
          color={'#fff'}
          padding={10}
          marginTop={hp('1%')}
          fontSize={wp('3.9%')}
          iconImage={require('../../../assets/arrow-r-white.png')}
          flexDirection={'row'}
          justifyContent={'center'}
          backgroundColor={'rgba(118, 118, 128, 0.24)'}
        />
        <View style={{height: hp('21%')}} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: wp('90%'),
    marginTop: hp('2%'),
  },
  frsttext: {
    color: '#fff',
    fontSize: wp('4.5%'),
  },
  detailView1: {
    width: wp('29%'),
    height: 128,
    borderWidth: 1,
    borderColor: 'rgba(84, 84, 88, 0.65)',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 3,
  },
  TempIconImg: {
    width: wp('5%'),
    height: hp('2.5%'),
    resizeMode: 'contain',
    marginBottom: hp('1%'),
  },
  avgTextStyle: {
    fontSize: wp('2.8%'),
    color: 'rgba(235, 235, 245, 0.6)',
    textAlign: 'center',
  },
  numbersTextStyle: {
    fontSize: wp('6.6%'),
    color: '#fff',
    fontWeight: '600',
  },
  ImageBackgroundStyle: {
    width: wp('100%'),
    height: hp('18%'),
    marginTop: hp('4%'),
    backgroundColor: 'transparent',
  },
  ActiveDeciveIconStyle: {
    width: wp('5%'),
    height: hp('2.5%'),
    resizeMode: 'contain',
  },
  imagebackUpperData: {
    position: 'absolute',
    marginTop: hp('46%'),
    marginLeft: wp('4%'),
    alignItems: 'center',
  },
  imagebackUpperData2: {
    position: 'absolute',
    marginTop: hp('54%'),
    marginLeft: wp('30%'),
    alignItems: 'center',
  },
  imagebackUpperData3: {
    position: 'absolute',
    marginTop: hp('50%'),
    marginLeft: wp('42%'),
    alignItems: 'center',
    width: wp('13%'),
    height: hp('6%'),
    borderRadius: wp('20%'),
    borderWidth: 3,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EBEBF54D',
  },
  imagebackUpperData4: {
    position: 'absolute',
    marginTop: hp('54%'),
    marginLeft: wp('70%'),
    alignItems: 'center',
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
  LiveViewStyle: {
    flexDirection: 'row',
    marginTop: hp('4%'),
    marginBottom: hp('2%'),
    width: wp('90%'),
    justifyContent: 'space-between',
  },
  livetextStyle: {
    fontSize: wp('4.5%'),
    color: '#fff',
    fontWeight: '600',
  },
  RealTimetextStyle: {
    fontSize: wp('3.9%'),
    color: 'rgba(235, 235, 245, 0.6)',
    fontWeight: '600',
  },
  image: {
    width: wp('20%'),
    height: hp('10%'),
    resizeMode: 'contain',
    marginBottom: hp('1%'),
  },
  image1: {
    width: wp('3.9%'),
    height: hp('3.5%'),
    resizeMode: 'contain',
  },
  imageGreater: {
    width: wp('6%'),
    height: hp('3%'),
    resizeMode: 'contain',
  },
  image2: {
    width: wp('2%'),
    height: hp('2%'),
    resizeMode: 'contain',
  },
  ViewLineStyle: {
    width: wp('90%'),
    height: hp('0.2%'),
    backgroundColor: '#545458A6',
    marginVertical: hp('0.7%'),
  },
  image3: {
    width: wp('4%'),
    height: hp('4%'),
    resizeMode: 'contain',
    marginRight: wp('1%'),
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: wp('90%'),
    marginVertical: hp('1%'),
  },
  GreendotsStyle: {
    width: wp('2%'),
    height: hp('1%'),
    backgroundColor: 'rgba(45, 181, 106, 1)',
    borderRadius: 4,
  },
  DropdownTextStyle: {
    color: '#fff',
    fontWeight: '600',
    fontSize: wp('3.9%'),
    marginLeft: wp('3%'),
  },
  dropdowninnerstyle: {
    alignItems: 'center',
    width: wp('90%'),
    justifyContent: 'space-between',
  },
  droopdownleftText: {
    color: 'rgba(235, 235, 245, 0.6)',
    fontSize: wp('3.9%'),
  },
  droopdownrightText: {
    color: '#fff',
    fontSize: wp('3.9%'),
  },
});

export default SensorOverviewComponent;
