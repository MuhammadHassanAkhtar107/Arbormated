import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableWithoutFeedback,
} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Svg, {Circle} from 'react-native-svg';
import {ScrollView} from 'react-native';
import ButtonComponent from '../elements/buttonComponent';
import ActiveAlertsComponent from './Activealertscomponent';
import LineChartComponent from './LineChartComponent';
import {TouchableOpacity} from 'react-native';
import MqttSubscriber from '../mqtt/mqttData';
const WeatherStationsne = () => {
  const radius = 38;
  const maxProgress = 100;
  const circumference = 2 * Math.PI * radius;
  const [activeButton, setActiveButton] = useState(1);
  const [weatherMessage, setWeatherMessage] = useState('');
  const [temperature, setTemperature] = useState(20);
  const centerX = 50;
  const centerY = 50;
  const calculateDotPosition = humidity => {
    const angle = (humidity / maxProgress) * 2 * Math.PI - Math.PI / 1;
    const x = centerX - radius * Math.cos(angle);
    const y = centerY - radius * Math.sin(angle);
    const progressOffset =
      ((maxProgress - humidity) / maxProgress) * circumference;
    return {x, y, progressOffset};
  };
  const {x: dotX, y: dotY, progressOffset} = calculateDotPosition(temperature);
  const handleButtonpress = e => {
    setActiveButton(e);
  };
  return (
    <View style={styles.container}>
      <MqttSubscriber
        topic="gateway/farm/weatherStation/GW-1"
        onMessage={message => {
          try {
            const data = JSON.parse(message);
            setWeatherMessage(data);
          } catch (error) {
            console.error('error', error);
          }
        }}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled={true}
        contentContainerStyle={styles.scrollContainer}>
        <View style={styles.stationNameView}>
          <Text style={styles.stationamestyle}>Station Name</Text>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Image
              source={require('../../../assets/GreenSignalIcon.png')}
              style={styles.imageSignal}
            />
            <Text style={styles.onlinetext}>Online</Text>
          </View>
        </View>
        <View style={{width: wp('90%')}}>
          <Text style={styles.stationNW}>Station NW</Text>
        </View>
        <View style={styles.boxView}>
          <View style={styles.SecondViewImages}>
            <TouchableWithoutFeedback>
              <Svg
                width="80"
                height="80"
                viewBox="0 0 100 100"
                pointerEvents="box-none">
                <Circle
                  cx={centerX}
                  cy={centerY}
                  r={radius}
                  stroke="#EBEBF599"
                  strokeWidth={5}
                  fill="none"
                />
                <Circle
                  cx={centerX}
                  cy={centerY}
                  r={radius}
                  stroke={'rgba(255, 69, 58, 1)'}
                  strokeWidth={5}
                  strokeDasharray={`${0.9 * circumference} ${circumference}`}
                  strokeDashoffset={progressOffset}
                  strokeLinecap="round"
                  fill="none"
                  rotation="30"
                  origin="50, 50"
                />
                <View style={styles.TextInnerChart}>
                  <Text style={styles.LinChartTemStyle}>
                    {weatherMessage.battery}%
                  </Text>
                  <Text style={styles.LowText}>Low</Text>
                </View>
              </Svg>
            </TouchableWithoutFeedback>
            <View style={styles.TextsStyles}>
              <Text style={styles.firsttxtStyle}>Battery</Text>
              <Text style={styles.secondtxtStyle}>needs to be charged</Text>
            </View>
          </View>
          <View style={styles.SecondViewImages}>
            {/* <Image
              source={require('../../../assets/SignalStrLines.png')}
              style={styles.SignalStrLinesstyle}
            /> */}
            <View style={styles.StrlinesViewStyle}>
              <View
                style={[
                  styles.SignalLinesStyle,
                  {
                    backgroundColor:
                      weatherMessage.signalStrength >= 1
                        ? 'rgba(45, 181, 106, 1)'
                        : 'gray',
                  },
                ]}
              />
              <View
                style={[
                  styles.SignalLinesStyle1,
                  {
                    backgroundColor:
                      weatherMessage.signalStrength >= 2
                        ? 'rgba(45, 181, 106, 1)'
                        : 'gray',
                  },
                ]}
              />
              <View
                style={[
                  styles.SignalLinesStyle2,
                  {
                    backgroundColor:
                      weatherMessage.signalStrength >= 3
                        ? 'rgba(45, 181, 106, 1)'
                        : 'gray',
                  },
                ]}
              />
            </View>
            <View style={styles.TextsStyles}>
              <Text style={styles.firsttxtStyle}>
                {weatherMessage.signalStrength} Signal Str.
              </Text>
              <Text style={styles.secondtxtStyle}>Stable connection</Text>
            </View>
          </View>
        </View>
        <View style={styles.stationtextStyles}>
          <Text style={styles.firstTextLeft}>Station ID</Text>
          <Text style={styles.firstTextRight}>WS-001</Text>
        </View>
        <View style={styles.ViewLineStyle} />
        <View style={styles.stationtextStyles}>
          <Text style={styles.firstTextLeft}>Connected node</Text>
          <Text style={styles.firstTextRight}>ND-103</Text>
        </View>
        <View style={styles.ViewLineStyle} />
        <View style={styles.stationtextStyles}>
          <Text style={styles.firstTextLeft}>Node serial number</Text>
          <Text style={styles.firstTextRight}>ND-103-A4567</Text>
        </View>
        <View style={styles.ViewLineStyle} />
        <View style={styles.stationtextStyles}>
          <Text style={styles.firstTextLeft}>Location</Text>
          <Text style={styles.firstTextRight}>{weatherMessage.location}</Text>
        </View>
        <View style={styles.ViewLineStyle} />
        <View style={styles.stationtextStyles}>
          <Text style={styles.firstTextLeft}>Coordinate</Text>
          <Text style={styles.firstTextRight}>35.6895° N, 139.6917° E</Text>
        </View>
        <View style={styles.ViewLineStyle} />
        <View style={styles.stationtextStyles}>
          <Text style={styles.firstTextLeft}>Last transmission</Text>
          <Text style={styles.firstTextRight}>
            {weatherMessage.lastTransmission}
          </Text>
        </View>
        <View style={styles.ViewLineStyle} />
        <View style={styles.stationMainView}>
          <Text style={styles.TxtWeather}>Live Sensor Readings</Text>
          <Text
            style={{
              color: '#EBEBF599',
              marginLeft: wp('2%'),
              fontSize: 12,
            }}>
            Real-time updates
          </Text>
        </View>
        <View style={styles.TempStationViewStyles}>
          <Text style={styles.leftTextStyle}>Temperature</Text>
          <View style={styles.RightFieldStyle}>
            <View style={styles.rigthFiledLeftView}>
              <Image
                source={require('../../../assets/TemperatureLevel.png')}
                style={styles.FieldIconStyle}
              />
              <Text style={styles.FieldText1}>{weatherMessage.temprature}</Text>
            </View>
            <Text style={styles.FieldText}>°C</Text>
          </View>
        </View>
        <View style={styles.TempStationViewStyles}>
          <Text style={styles.leftTextStyle}>Humidity</Text>
          <View style={styles.RightFieldStyle}>
            <View style={styles.rigthFiledLeftView}>
              <Image
                source={require('../../../assets/HumidityIcon.png')}
                style={styles.FieldIconStyle}
              />
              <Text style={styles.FieldText1}>{weatherMessage.humidity}</Text>
            </View>
            <Text style={styles.FieldText}>%</Text>
          </View>
        </View>
        <View style={styles.TempStationViewStyles}>
          <Text style={styles.leftTextStyle}>Soil moisture</Text>
          <Text
            style={{
              marginLeft: -wp('26%'),
              color: '#FF453A',
              fontSize: 12,
            }}>
            (High)
          </Text>
          <View style={styles.RightRedFieldStyle}>
            <View style={styles.rigthFiledLeftView}>
              <Image
                source={require('../../../assets/SoilMoistureIcon.png')}
                style={styles.FieldIconStyle}
              />
              <Text style={styles.FieldText1}>
                {weatherMessage.soilMoisture}
              </Text>
            </View>
            <Text style={styles.FieldText}>%</Text>
          </View>
        </View>
        <View style={styles.TempStationViewStyles}>
          <Text style={styles.leftTextStyle}>Wind Speed</Text>
          <View style={styles.RightFieldStyle}>
            <View style={styles.rigthFiledLeftView}>
              <Image
                source={require('../../../assets/WindSpeedIcon.png')}
                style={styles.FieldIconStyle}
              />
              <Text style={styles.FieldText1}>{weatherMessage.windSpeed}</Text>
            </View>
            <Text style={styles.FieldText}>km/h</Text>
          </View>
        </View>
        <View style={styles.TempStationViewStyles}>
          <Text style={styles.leftTextStyle}>Pressure</Text>
          <Text
            style={{
              marginLeft: -wp('33%'),
              color: '#FFD60A',
              fontSize: 12,
            }}>
            (Low)
          </Text>
          <View style={styles.RightYellowFieldStyle}>
            <View style={styles.rigthFiledLeftView}>
              <Image
                source={require('../../../assets/PressureIcon.png')}
                style={styles.FieldIconStyle}
              />
              <Text style={styles.FieldText1}>{weatherMessage.pressure}</Text>
            </View>
            <Text style={styles.FieldText}>°C</Text>
          </View>
        </View>
        <ButtonComponent
          width={wp('90%')}
          borderRadius={wp('3%')}
          Buttontitle={'View Location on Map'}
          color={'#fff'}
          padding={10}
          backgroundColor={'rgba(118, 118, 128, 0.24)'}
          textAlign={'center'}
          marginTop={hp('2%')}
          fontSize={wp('3.9%')}
        />
        <Text style={styles.weathertrendchartText1}>Station Trend & Chart</Text>
        <TouchableOpacity style={styles.tempchartDropDown}>
          <Text style={styles.Temperaturetext}>Temperature</Text>
          <Image
            source={require('../../../assets/drowpDownImg.png')}
            style={styles.drowpdownimg}
          />
        </TouchableOpacity>
        <View style={styles.innerdaysViewStyle}>
          <TouchableOpacity
            onPress={() => handleButtonpress(1)}
            style={[
              styles.buttonViewUper,
              {
                backgroundColor: activeButton === 1 ? '#FFFFFF' : 'transparent',
              },
            ]}>
            <Text
              style={[
                styles.buttonTextUper,
                {color: activeButton === 1 ? '#000' : '#fff'},
              ]}>
              1D
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => handleButtonpress(2)}
            style={[
              styles.buttonViewUper,
              {
                backgroundColor: activeButton === 2 ? '#FFFFFF' : 'transparent',
              },
            ]}>
            <Text
              style={[
                styles.buttonTextUper,
                {color: activeButton === 2 ? '#000' : '#fff'},
              ]}>
              7D
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => handleButtonpress(3)}
            style={[
              styles.buttonViewUper,
              {
                backgroundColor: activeButton === 3 ? '#FFFFFF' : 'transparent',
              },
            ]}>
            <Text
              style={[
                styles.buttonTextUper,
                {color: activeButton === 3 ? '#000' : '#fff'},
              ]}>
              1M
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => handleButtonpress(4)}
            style={[
              styles.buttonViewUper,
              {
                backgroundColor: activeButton === 4 ? '#FFFFFF' : 'transparent',
              },
            ]}>
            <Text
              style={[
                styles.buttonTextUper,
                {color: activeButton === 4 ? '#000' : '#fff'},
              ]}>
              1Y
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => handleButtonpress(5)}
            style={[
              styles.buttonViewUper,
              {
                backgroundColor: activeButton === 5 ? '#FFFFFF' : 'transparent',
              },
            ]}>
            <Image
              style={[
                styles.ButtonViewImage,
                {color: activeButton === 5 ? '#000' : '#fff'},
              ]}
              source={require('../../../assets/calendar-icon-new.png')}
            />
          </TouchableOpacity>
        </View>
        <LineChartComponent />
        <ButtonComponent
          width={wp('90%')}
          borderRadius={wp('3%')}
          Buttontitle={'Download Report (CSV/PDF)'}
          color={'#fff'}
          padding={10}
          backgroundColor={'rgba(118, 118, 128, 0.24)'}
          textAlign={'center'}
          marginTop={hp('2%')}
          fontSize={wp('3.9%')}
        />
        <View style={styles.activealertupdatehour}>
          <Text style={styles.weathertrendchartText}>Active Alerts</Text>
          <Text style={styles.textHighLowHigh}>Updated 1 hours ago</Text>
        </View>
        <ActiveAlertsComponent
          iconSource={require('../../../assets/soil-moisture-svgrepo.png')}
          title={'Excessive Soil Moisture Detected!'}
          alertColor={'#FF453A'}
          message={
            'Stop irrigation immediately. Improve soil drainage and aeration to prevent root rot. Consider adjusting watering schedules.'
          }
          messageColor={''}
        />
        <ActiveAlertsComponent
          iconSource={require('../../../assets/pressureActiveAlert.png')}
          title={'Low Pressure Detected'}
          alertColor={'#FFD60A'}
          message={
            'Potential storm risk. Secure loose structures, monitor upcoming weather updates, and prepare for sudden weather changes.'
          }
          messageColor={''}
        />
        <View style={{width: wp('90%'), height: hp('10%')}} />
      </ScrollView>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
  },
  scrollContainer: {
    flexGrow: 1,
    alignItems: 'center',
  },
  stationNameView: {
    width: wp('90%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp('2%'),
    alignItems: 'center',
  },
  stationamestyle: {
    fontSize: hp('2%'),
    color: 'rgba(235, 235, 245, 0.6)',
  },
  TextInnerChart: {
    marginTop: hp('3%'),
    marginLeft: wp('5%'),
    width: wp('12%'),
    padding: hp('0.1%'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  LinChartTemStyle: {
    color: 'rgba(255, 69, 58, 1)',
    fontSize: hp('1.8%'),
    fontWeight: '800',
  },
  LowText: {
    fontSize: hp('1.5%'),
    color: 'rgba(235, 235, 245, 0.6)',
  },
  imageSignal: {
    width: wp('4%'),
    height: hp('3%'),
    resizeMode: 'contain',
    marginRight: wp('2%'),
  },
  onlinetext: {
    fontSize: hp('2%'),
    color: 'rgba(45, 181, 106, 1)',
  },
  stationNW: {
    fontSize: hp('3%'),
    color: '#fff',
    fontWeight: '600',
    marginTop: hp('0.5%'),
  },
  boxView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp('2%'),
    gap: wp('2%'),
    width: wp('90%'),
  },
  TxtWeather: {
    fontSize: wp('3.8%'),
    color: '#fff',
  },
  SecondViewImages: {
    alignItems: 'center',
    justifyContent: 'space-between',
    width: wp('44%'),
    borderRadius: wp('4%'),
    borderColor: 'rgba(84, 84, 88, 0.65)',
    borderWidth: 1,
    flexDirection: 'row',
  },
  stationtextStyles: {
    width: wp('90%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: hp('2%'),
  },
  firstTextLeft: {
    fontSize: wp('4%'),
    color: 'rgba(235, 235, 245, 0.6)',
  },
  firstTextRight: {
    fontSize: wp('4%'),
    color: '#fff',
  },
  ViewLineStyle: {
    width: wp('90%'),
    height: hp('0.1'),
    backgroundColor: '#545458A6',
    marginTop: hp('2%'),
    zIndex: 10,
  },
  stationMainView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: wp('90%'),
    paddingVertical: wp('3%'),
    marginTop: hp('2%'),
  },
  TempStationViewStyles: {
    width: wp('90%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    // alignItems:'center'
    marginTop: hp('0.1%'),
  },
  leftTextStyle: {
    color: '#EBEBF599',
    // marginLeft: wp('2%'),
    fontSize: 12,
  },
  RightFieldStyle: {
    width: wp('35%'),
    justifyContent: 'space-between',
    backgroundColor: '#78788052',
    flexDirection: 'row',
    padding: '1.5%',
    paddingHorizontal: '2%',
    height: '90%',
    alignItems: 'center',
    borderRadius: 5,
  },
  RightRedFieldStyle: {
    width: wp('35%'),
    justifyContent: 'space-between',
    backgroundColor: '#78788052',
    flexDirection: 'row',
    padding: '1.5%',
    paddingHorizontal: '2%',
    height: '90%',
    alignItems: 'center',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#FF453A',
  },
  RightYellowFieldStyle: {
    width: wp('35%'),
    justifyContent: 'space-between',
    backgroundColor: '#78788052',
    flexDirection: 'row',
    padding: '1.5%',
    paddingHorizontal: '2%',
    height: '90%',
    alignItems: 'center',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#FFD60A',
  },
  rigthFiledLeftView: {
    flexDirection: 'row',
    width: '30%',
    justifyContent: 'space-between',
    // alignItems: 'center',
  },
  weathertrendchartText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  dot: {
    position: 'absolute',
    width: wp('2.7%'),
    height: hp('1.2%'),
    borderRadius: 5,
    backgroundColor: 'white',
  },
  FieldIconStyle: {
    width: wp('4%'),
    height: hp('2%'),
    resizeMode: 'contain',
  },
  FieldText: {
    fontSize: 12,
    color: '#FFFFFF',
  },
  FieldText1: {
    fontSize: 12,
    color: '#FFFFFF',
    marginLeft: wp('2%'),
    width: wp('15%'),
  },
  weathertrendchartText1: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginTop: hp('3%'),
  },
  tempchartDropDown: {
    width: wp('90%'),
    height: hp('4.3%'),
    borderRadius: 7,
    borderColor: '#EBEBF54D',
    borderWidth: 1,
    marginTop: hp('2%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp('4%'),
    alignItems: 'center',
  },
  Temperaturetext: {
    fontSize: 12,
    color: '#fff',
  },
  drowpdownimg: {
    width: wp('3%'),
    height: hp('1%'),
  },
  innerdaysViewStyle: {
    width: wp('90%'),
    flexDirection: 'row',
    borderRadius: 2,
    marginTop: hp('2%'),
    justifyContent: 'space-evenly',
    borderWidth: 1,
    borderColor: '#EBEBF54D',
    borderRadius: 7,
    paddingHorizontal: 4,
  },
  buttonTextUper: {
    fontSize: 14,
    color: '#669839',
    alignSelf: 'center',
    textAlign: 'center',
    fontWeight: '600',
  },
  ButtonViewImage: {
    width: wp('5%'),
    height: hp('2.5%'),
    resizeMode: 'contain',
  },
  buttonViewUper: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0)',
    borderRadius: 6,
    paddingVertical: wp('1.5%'),
    paddingHorizontal: wp('7%'),
  },
  activealertupdatehour: {
    width: wp('90%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp('4%'),
    marginBottom: hp('2%'),
    alignItems: 'center',
  },
  textHighLowHigh: {
    fontSize: 12,
    color: '#EBEBF599',
  },
  TextsStyles: {
    width: '55%',
  },
  firsttxtStyle: {
    fontSize: hp('2.2%'),
    color: '#fff',
    fontWeight: '600',
  },
  secondtxtStyle: {
    fontSize: hp('1.7%'),
    color: 'rgba(235, 235, 245, 0.6)',
  },
  SignalStrLinesstyle: {
    width: wp('12%'),
    height: hp('6%'),
    marginLeft: wp('4%'),
  },
  StrlinesViewStyle: {
    flexDirection: 'row',
    width: 40,
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginLeft: wp('4%'),
  },
  SignalLinesStyle: {
    width: wp('2.1%'),
    height: hp('2.3%'),
  },
  SignalLinesStyle1: {
    width: wp('2.1%'),
    height: hp('3.7%'),
  },
  SignalLinesStyle2: {
    width: wp('2.1%'),
    height: hp('5.5%'),
  },
  locationicon: {
    width: hp('3.6%'),
    height: hp('3.6%'),
    resizeMode: 'contain',
  },
});
export default WeatherStationsne;
