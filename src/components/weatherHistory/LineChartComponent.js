import {
  PanResponder,
  StyleSheet,
  Text,
  View,
  Dimensions,
  Image,
  ScrollView,
  TouchableOpacity,
  Modal,
} from 'react-native';
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { LineChart } from 'react-native-chart-kit';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import ButtonComponent from '../elements/buttonComponent';
const screenWidth = Dimensions.get('window').width;

const Checkbox = ({ isChecked, onPress }) => {
  return (
    <TouchableOpacity
      style={[styles.checkbox, isChecked && styles.checked]}
      onPress={onPress}
      activeOpacity={0.7}>
      {isChecked && (
        <Image
          source={require('../../../assets/BlackTick.png')}
          style={styles.tickIcon}
        />
      )}
    </TouchableOpacity>
  );
};

const LineChartComponent = ({
  TemperatureApiData,
  humidityApiData,
  SoilMoistureApiData,
  WindApiData,
  PressureApiData,
  ChartBottomDate,
  HandleButtonPress
}) => {
  const [linePosition, setLinePosition] = useState('');
  const [selectedValues, setSelectedValues] = useState({});
  const [openModal, setOpenModal] = useState(false);
  const [isChecked011, setIsChecked011] = useState(false);
  const [isChecked11, setIsChecked11] = useState(false);
  const [isChecked22, setIsChecked22] = useState(false);
  const [isChecked33, setIsChecked33] = useState(false);
  const [checkboxStates, setCheckboxStates] = useState({
    isChecked01: true,
    isChecked1: false,
    isChecked2: false,
    isChecked3: false,
    isChecked: false,
  });
  const safeHumidityData = Array.isArray(humidityApiData)
    ? humidityApiData
    : [35, 28, 29, 30, 31, 25, 30, 35, 32, 30, 40];
  const safeTemperatureData = Array.isArray(TemperatureApiData)
    ? TemperatureApiData
    : [38, 28, 29, 25, 31, 30, 30, 35, 35, 30, 42];
  const safeWindData = Array.isArray(WindApiData)
    ? WindApiData
    : [32, 28, 29, 26, 31, 25, 30, 39, 32, 30, 38];
  const safeSoilMoistureData = Array.isArray(SoilMoistureApiData)
    ? SoilMoistureApiData
    : [33, 28, 29, 30, 35, 25, 32, 30, 32, 30, 39];
  const safePressureData = Array.isArray(PressureApiData)
    ? PressureApiData
    : [25, 27, 29, 30, 31, 20, 30, 35, 32, 30, 35];

  const [allStations, setAllStations] = useState([
    {
      id: 1,
      name: 'Humidity (%)',
      visible: false,
      showCross: false,
      textColor: 'rgba(255, 214, 10, 1)',
      borderColor: 'rgba(255, 214, 10, 1)',
      chartColor: 'rgba(255, 214, 10, 1)',
      checkboxKey: 'isChecked1',
      dataKey: 'humidity',
      data: safeHumidityData,
    },
    {
      id: 2,
      name: 'Temperature (°C)',
      visible: true,
      showCross: false,
      textColor: 'rgba(45, 181, 106, 1)',
      borderColor: 'rgba(45, 181, 106, 1)',
      chartColor: 'rgba(45, 181, 106, 1)',
      checkboxKey: 'isChecked01',
      dataKey: 'temperature',
      data: safeTemperatureData,
    },
    {
      id: 3,
      name: 'Wind (km/h)',
      visible: false,
      showCross: false,
      textColor: 'rgba(255, 69, 58, 1)',
      borderColor: 'rgba(255, 69, 58, 1)',
      chartColor: 'rgba(255, 69, 58, 1)',
      checkboxKey: 'isChecked3',
      dataKey: 'wind',
      data: safeWindData,
    },
    {
      id: 4,
      name: 'Soil Moisture (%)',
      visible: false,
      showCross: false,
      textColor: 'rgba(0, 122, 255, 1)',
      borderColor: 'rgba(0, 122, 255, 1)',
      chartColor: 'rgba(0, 122, 255, 1)',
      checkboxKey: 'isChecked2',
      dataKey: 'soilMoisture',
      data: safeSoilMoistureData,
    },
    {
      id: 5,
      name: 'Pressure (hPa)',
      visible: false,
      showCross: false,
      textColor: 'rgba(175, 82, 222, 1)',
      borderColor: 'rgba(175, 82, 222, 1)',
      chartColor: 'rgba(175, 82, 222, 1)',
      checkboxKey: 'isChecked',
      dataKey: 'pressure',
      data: safePressureData,
    },
  ]);

  useEffect(() => {
    const apiDataMap = {
      humidity: Array.isArray(humidityApiData)
        ? humidityApiData
        : [35, 28, 29, 30, 31, 25, 30, 35, 32, 30, 40],
      temperature: Array.isArray(TemperatureApiData)
        ? TemperatureApiData
        : [38, 28, 29, 25, 31, 30, 30, 35, 35, 30, 42],
      wind: Array.isArray(WindApiData)
        ? WindApiData
        : [32, 28, 29, 26, 31, 25, 30, 39, 32, 30, 38],
      soilMoisture: Array.isArray(SoilMoistureApiData)
        ? SoilMoistureApiData
        : [33, 28, 29, 30, 35, 25, 32, 30, 32, 30, 39],
      pressure: Array.isArray(PressureApiData)
        ? PressureApiData
        : [25, 27, 29, 30, 31, 20, 30, 35, 32, 30, 35],
    };
    setAllStations(prev =>
      prev.map(station => ({
        ...station,
        data: apiDataMap[station.dataKey] || station.data,
      })),
    );
  }, [
    TemperatureApiData,
    humidityApiData,
    SoilMoistureApiData,
    WindApiData,
    PressureApiData,
  ]);

  const toggleCheckbox = key => {
    const newCheckedValue = !checkboxStates[key];
    setCheckboxStates(prev => ({
      ...prev,
      [key]: newCheckedValue,
    }));
    setAllStations(prevStations =>
      prevStations.map(station =>
        station.checkboxKey === key
          ? { ...station, visible: newCheckedValue, showCross: false }
          : station,
      ),
    );
  };

  const closeModalView = () => {
    setOpenModal(false);
  };

  const openModalView = () => {
    setOpenModal(true);
  };

  const handleLongPress = id => {
    setAllStations(prev =>
      prev.map(station =>
        station.id === id
          ? { ...station, showCross: !station.showCross }
          : station,
      ),
    );
  };

  const handleRemove = id => {
    setAllStations(prev =>
      prev.map(station => {
        if (station.id === id) {
          setCheckboxStates(prevCheckboxes => ({
            ...prevCheckboxes,
            [station.checkboxKey]: false,
          }));
          return { ...station, visible: false, showCross: false };
        }
        return station;
      }),
    );
    const removedStation = allStations.find(station => station.id === id);
    if (removedStation) {
      setSelectedValues(prev => {
        const newValues = { ...prev };
        delete newValues[removedStation.dataKey];
        return newValues;
      });
    }
  };

  const visibleStations = allStations.filter(station => station.visible);

  const generateChartData = useCallback(() => {
    const dataLength = allStations[0]?.data?.length || 30;
    const labels = ChartBottomDate?.length
      ? ChartBottomDate.slice(0, dataLength)
      : Array.from({ length: dataLength }, (_, i) => `${i + 1}`);
    const datasets = visibleStations.map(station => {
      const stationData = Array.isArray(station.data) ? station.data : [];
      return {
        data: stationData.slice(0, dataLength).length
          ? stationData.slice(0, dataLength)
          : Array(dataLength).fill(0),
        color: () => station.chartColor,
        strokeWidth: 3,
      };
    });
    return { labels, datasets };
  }, [ChartBottomDate, allStations]);

  const chartData = useMemo(() => generateChartData(), [generateChartData]);
  const chartWidth = screenWidth * (HandleButtonPress === 1 ? 0.80 : 0.85);
  const chartWidths = screenWidth * (HandleButtonPress === 1 ? 1.11 : 1.06)
  const chartOffset = wp('15%');

  const panResponder = useCallback(
    PanResponder.create({
      onStartShouldSetPanResponder: (evt, gestureState) => {
        return Math.abs(gestureState.dx) > Math.abs(gestureState.dy);
      },
      onMoveShouldSetPanResponder: (evt, gestureState) => {
        return Math.abs(gestureState.dx) > Math.abs(gestureState.dy);
      },
      onPanResponderMove: (_, gestureState) => {
        const newX = Math.max(0, Math.min(chartWidth, gestureState.moveX - chartOffset));
        setLinePosition(newX);
        if (
          chartData.datasets.length > 0 &&
          Array.isArray(chartData.datasets[0].data)
        ) {
          const dataLength = chartData.datasets[0].data.length;
          let index = Math.round((newX / chartWidth) * (dataLength - 1));
          index = Math.max(0, Math.min(index, dataLength - 1));
          const newSelectedValues = {};
          visibleStations.forEach(station => {
            newSelectedValues[station.dataKey] = Array.isArray(station.data)
              ? station.data[index] || 0
              : 0;
          });
          setSelectedValues(newSelectedValues);
        }
      },
    }),
    [chartWidth, chartData, visibleStations]
  );
  return (
    <View style={styles.container}>
      <View
        style={{ width: wp('90%'), flexDirection: 'row', marginTop: hp('2%') }}>
        <TouchableOpacity
          style={styles.PlusImgBackStyle}
          onPress={openModalView}>
          <Image
            source={require('../../../assets/PlusSign.png')}
            style={styles.plusIcon}
          />
        </TouchableOpacity>
        <ScrollView
          style={styles.stationsView}
          contentContainerStyle={styles.scrollContent}
          horizontal
          showsHorizontalScrollIndicator={false}
          bounces={true}>
          {visibleStations.map(station => (
            <TouchableOpacity
              key={`container-${station.id}`}
              style={[
                styles.stationNWViewYellowStyle,
                { borderColor: station.borderColor },
              ]}
              onLongPress={() => handleLongPress(station.id)}>
              <Text style={{ color: station.textColor }}>{station.name}</Text>
              {station.showCross && (
                <TouchableOpacity onPress={() => handleRemove(station.id)}>
                  <Text
                    style={{
                      color: station.borderColor,
                      fontSize: 24,
                      fontWeight: '600',
                      marginLeft: wp('2%'),
                      marginTop: -4,
                    }}>
                    x
                  </Text>
                </TouchableOpacity>
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
      <View
        style={styles.ChartViewStyle} {...panResponder.panHandlers}>
        {chartData.datasets.length > 0 &&
          chartData.datasets.every(
            dataset => Array.isArray(dataset.data) && dataset.data.length > 0,
          ) ? (
          <LineChart
            data={chartData}
            width={chartWidths}
            height={hp('55%')}
            yAxisSuffix={
              visibleStations.length > 0
                ? visibleStations[0].name.match(/\(([^)]+)\)/)?.[1]
                : ''
            }
            yAxisInterval={1}
            withVerticalLines={false}
            yAxisLabelCount={10}
            fromZero={false}
            chartConfig={{
              backgroundColor: '#1E2923',
              backgroundGradientFrom: '#000',
              backgroundGradientTo: '#000',
              color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
              style: { borderRadius: 16 },
              decimalPlaces: 0,
              fillShadowGradient: 'transparent',
              fillShadowGradientOpacity: 0,
            }}
            bezier={false}
            withDots={false}
            verticalLabelRotation={0}
            style={{
              borderRadius: 16,
              marginLeft: -wp('3%'),
            }}
          />
        ) : (
          <Text style={{ color: '#fff', marginLeft: wp('6%') }}>No data to display</Text>
        )}
        {allStations.length > 0 && visibleStations.length > 0 && (
          <View style={styles.verticalLineContainer}>
            <View style={[styles.verticalLine, { left: linePosition }]} />
          </View>
        )}
      </View>
      <View
        style={{
          flexDirection: 'row',
          width: wp('90%'),
          justifyContent: 'center',
          gap: wp('3%'),
          flexWrap: 'wrap',
          marginTop: hp('1%'),
        }}>
        {visibleStations.map(station => (
          <View
            key={station.id}
            style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View
              style={{
                width: wp('1%'),
                height: hp('0.5%'),
                borderRadius: wp('1%'),
                marginRight: wp('1%'),
                backgroundColor: station.textColor,
              }}
            />
            <Text style={styles.TempDegreeText}>
              {selectedValues[station.dataKey] || 0}{' '}
              {station.name.split(' ')[0]}
            </Text>
          </View>
        ))}
      </View>
      <Modal
        visible={openModal}
        transparent={true}
        animationType="slide"
        onBackdropPress={closeModalView}
        backdropOpacity={0.5}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalMainView}>
            <View style={{ alignItems: 'center' }}>
              <TouchableOpacity onPress={closeModalView}>
                <View style={styles.topLineView} />
              </TouchableOpacity>
              <View style={styles.selectcompareview}>
                <Text style={styles.firstTextStyle}>
                  Select to Compare (Station NW)
                </Text>
                <TouchableOpacity onPress={closeModalView}>
                  <Image
                    source={require('../../../assets/CrossIconBackGray.png')}
                    style={styles.CrossTopIcon}
                  />
                </TouchableOpacity>
              </View>
            </View>
            <Text style={styles.parameterTextStyle}>vs. Parameter (max 2)</Text>
            <Text style={styles.DiffparameterTextStyle}>
              Different parameters in this Weather Station
            </Text>
            <View style={styles.TempselectedView}>
              <Text
                style={[
                  styles.tempDegreeText,
                  {
                    color: checkboxStates.isChecked01
                      ? '#fff'
                      : 'rgba(235, 235, 245, 0.6)',
                  },
                ]}>
                Temperature (°C)
              </Text>
              <Checkbox
                isChecked={checkboxStates.isChecked01}
                onPress={() => toggleCheckbox('isChecked01')}
              />
            </View>
            <View style={styles.ViewLineStyle} />
            <View style={styles.TempselectedView}>
              <Text
                style={[
                  styles.tempDegreeText,
                  {
                    color: checkboxStates.isChecked1
                      ? '#fff'
                      : 'rgba(235, 235, 245, 0.6)',
                  },
                ]}>
                Humidity (%)
              </Text>
              <Checkbox
                isChecked={checkboxStates.isChecked1}
                onPress={() => toggleCheckbox('isChecked1')}
              />
            </View>
            <View style={styles.ViewLineStyle} />
            <View style={styles.TempselectedView}>
              <Text
                style={[
                  styles.tempDegreeText,
                  {
                    color: checkboxStates.isChecked2
                      ? '#fff'
                      : 'rgba(235, 235, 245, 0.6)',
                  },
                ]}>
                Soil Moisture (%)
              </Text>
              <Checkbox
                isChecked={checkboxStates.isChecked2}
                onPress={() => toggleCheckbox('isChecked2')}
              />
            </View>
            <View style={styles.ViewLineStyle} />
            <View style={styles.TempselectedView}>
              <Text
                style={[
                  styles.tempDegreeText,
                  {
                    color: checkboxStates.isChecked3
                      ? '#fff'
                      : 'rgba(235, 235, 245, 0.6)',
                  },
                ]}>
                Wind Speed (km/h)
              </Text>
              <Checkbox
                isChecked={checkboxStates.isChecked3}
                onPress={() => toggleCheckbox('isChecked3')}
              />
            </View>
            <View style={styles.ViewLineStyle} />
            <View style={styles.TempselectedView}>
              <Text
                style={[
                  styles.tempDegreeText,
                  {
                    color: checkboxStates.isChecked
                      ? '#fff'
                      : 'rgba(235, 235, 245, 0.6)',
                  },
                ]}>
                Pressure (hPa)
              </Text>
              <Checkbox
                isChecked={checkboxStates.isChecked}
                onPress={() => toggleCheckbox('isChecked')}
              />
            </View>
            <View style={styles.ViewLineStyle} />
            <Text style={styles.parameterTextStyle}>
              vs. Weather Station (max 3)
            </Text>
            <Text style={styles.DiffparameterTextStyle}>
              Same parameters in different Weather Station
            </Text>
            <View style={styles.TempselectedView}>
              <Text
                style={[
                  styles.tempDegreeText,
                  {
                    color:
                      isChecked011 === true
                        ? '#fff'
                        : 'rgba(235, 235, 245, 0.6)',
                  },
                ]}>
                Station NW
              </Text>
              <View style={{ flexDirection: 'row' }}>
                <Text
                  style={[
                    styles.TickleftText,
                    {
                      color:
                        isChecked011 === true
                          ? '#fff'
                          : 'rgba(235, 235, 245, 0.6)',
                    },
                  ]}>
                  Online
                </Text>
                <Checkbox
                  isChecked={isChecked011}
                  onPress={() => setIsChecked011(!isChecked011)}
                />
              </View>
            </View>
            <View style={styles.ViewLineStyle} />
            <View style={styles.TempselectedView}>
              <Text
                style={[
                  styles.tempDegreeText1,
                  {
                    color:
                      isChecked11 === true
                        ? '#fff'
                        : 'rgba(235, 235, 245, 0.6)',
                  },
                ]}>
                Station SW
              </Text>
              <View style={{ flexDirection: 'row' }}>
                <Text
                  style={[
                    styles.TickleftText,
                    {
                      color:
                        isChecked11 === true
                          ? '#fff'
                          : 'rgba(235, 235, 245, 0.6)',
                    },
                  ]}>
                  Online
                </Text>
                <Checkbox
                  isChecked={isChecked11}
                  onPress={() => setIsChecked11(!isChecked11)}
                />
              </View>
            </View>
            <View style={styles.ViewLineStyle} />
            <View style={styles.TempselectedView}>
              <Text
                style={[
                  styles.tempDegreeText1,
                  {
                    color:
                      isChecked22 === true
                        ? '#fff'
                        : 'rgba(235, 235, 245, 0.6)',
                  },
                ]}>
                Station SE
              </Text>
              <View style={{ flexDirection: 'row' }}>
                <Text
                  style={[
                    styles.TickleftText,
                    {
                      color:
                        isChecked22 === true
                          ? '#fff'
                          : 'rgba(235, 235, 245, 0.6)',
                    },
                  ]}>
                  Online
                </Text>
                <Checkbox
                  isChecked={isChecked22}
                  onPress={() => setIsChecked22(!isChecked22)}
                />
              </View>
            </View>
            <View style={styles.ViewLineStyle} />
            <View style={styles.TempselectedView}>
              <Text
                style={[
                  styles.tempDegreeText,
                  {
                    color:
                      isChecked33 === true
                        ? '#fff'
                        : 'rgba(235, 235, 245, 0.6)',
                  },
                ]}>
                Station NE
              </Text>
              <View style={{ flexDirection: 'row' }}>
                <Text
                  style={[
                    styles.TickleftText,
                    {
                      color:
                        isChecked33 === true
                          ? '#fff'
                          : 'rgba(235, 235, 245, 0.6)',
                    },
                  ]}>
                  Offline 24 days ago
                </Text>
                <Checkbox
                  isChecked={isChecked33}
                  onPress={() => setIsChecked33(!isChecked33)}
                />
              </View>
            </View>
            <View style={styles.ViewLineStyle} />
            <ButtonComponent
              width={wp('90%')}
              borderRadius={wp('3%')}
              Buttontitle={'Compare now'}
              color={'#000'}
              padding={wp('3%')}
              backgroundColor={'rgba(45, 181, 106, 1)'}
              textAlign={'center'}
              marginTop={hp('2%')}
              fontSize={wp('3.9%')}
              onPress={closeModalView}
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
    backgroundColor: '#000',
    alignItems: 'center',
  },
  stationsView: {
    width: wp('100%'),
  },
  scrollContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  PlusImgBackStyle: {
    backgroundColor: 'rgba(118, 118, 128, 0.24)',
    width: wp('10%'),
    height: hp('5%'),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: wp('2%'),
    marginRight: wp('2%'),
  },
  plusIcon: {
    width: '35%',
    height: '35%',
    resizeMode: 'contain',
  },
  stationNWViewYellowStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    height: hp('4.5%'),
    paddingHorizontal: wp('2%'),
    borderColor: 'rgba(255, 214, 10, 1)',
    borderWidth: 1,
    borderRadius: 10,
    marginLeft: wp('2%'),
  },
  stationNWViewRedStyle: {
    paddingVertical: wp('2%'),
    paddingHorizontal: wp('3%'),
    borderColor: 'rgba(255, 69, 58, 1)',
    borderWidth: 1,
    borderRadius: 10,
    marginLeft: wp('2%'),
    alignItems: 'center',
  },
  AllstationsText: {
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(45, 181, 106, 1)',
  },
  AllstationsYellowText: {
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(255, 214, 10, 1)',
  },
  AllstationsRedText: {
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(255, 69, 58, 1)',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalMainView: {
    width: wp('100%'),
    height: hp('93%'),
    backgroundColor: 'rgba(28, 28, 30, 1)',
    borderTopLeftRadius: wp('3%'),
    borderTopRightRadius: wp('3%'),
    paddingHorizontal: wp('4%'),
  },
  topLineView: {
    width: wp('10%'),
    height: hp('0.6%'),
    margin: wp('2%'),
    backgroundColor: 'rgba(235, 235, 245, 0.3)',
    borderRadius: 10,
  },
  selectcompareview: {
    flexDirection: 'row',
    marginTop: hp('1%'),
  },
  firstTextStyle: {
    color: 'rgba(255, 255, 255, 1)',
    fontSize: wp('4.5%'),
    marginLeft: wp('13%'),
  },
  CrossTopIcon: {
    width: wp('6%'),
    height: hp('3%'),
    resizeMode: 'contain',
    marginLeft: wp('7%'),
  },
  parameterTextStyle: {
    fontSize: wp('3.9%'),
    color: '#fff',
    fontWeight: '600',
    marginTop: hp('2%'),
  },
  DiffparameterTextStyle: {
    fontSize: wp('2.8%'),
    color: 'rgba(235, 235, 245, 0.6)',
  },
  TempselectedView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp('1.8%'),
  },
  tempDegreeText: {
    fontSize: wp('4.5%'),
    color: 'rgba(235, 235, 245, 0.6)',
  },
  tempDegreeText1: {
    fontSize: wp('4.5%'),
    color: '#fff',
  },
  TickleftText: {
    fontSize: wp('3.9%'),
    color: 'rgba(235, 235, 245, 0.6)',
    marginRight: wp('4%'),
  },
  tickImageStyles: {
    width: wp('6.5%'),
    height: hp('3%'),
  },
  ViewLineStyle: {
    width: wp('90%'),
    height: hp('0.1'),
    backgroundColor: '#545458A6',
    marginTop: hp('2%'),
    zIndex: 10,
  },
  checkbox: {
    width: wp('5%'),
    height: hp('2.5%'),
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
  buttonViewUper: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0)',
    borderRadius: 6,
    paddingVertical: wp('1.5%'),
    paddingHorizontal: wp('7%'),
  },
  ChartViewStyle: {
    width: wp('100%'),
    height: hp('48%'),
    marginTop: hp('2%'),
  },
  verticalLineContainer: {
    position: 'relative',
    marginTop: -hp('55%'),
    marginLeft: wp('6%'),
  },
  verticalLine: {
    position: 'absolute',
    height: hp('43.4%'),
    width: wp('0.5%'),
    backgroundColor: 'white',
    marginLeft: wp('8%'),
  },
  dot: {
    position: 'absolute',
    width: wp('2.7%'),
    height: hp('1.2%'),
    borderRadius: 5,
    backgroundColor: 'white',
  },
  TempDegreeText: {
    fontSize: wp('3%'),
    color: '#fff',
    textAlign: 'center',
  },
});

export default LineChartComponent;
