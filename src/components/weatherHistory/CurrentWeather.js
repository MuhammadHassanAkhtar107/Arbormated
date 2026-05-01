import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  PanResponder,
  StyleSheet
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import ButtonComponent from '../elements/buttonComponent';
import { useSelector } from 'react-redux';
import WeatherCircle from './WeatherCircleComponent';
import { LineChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width;
const chartWidth = screenWidth * 0.75;

const CurrentWeather = () => {
  const weather = useSelector(state => state.selectedFarmWeather.weather);
  let forecast = weather.currentWeather.forecast;
  const currentWeather = weather.currentWeather.current;
  const location = weather.currentWeather.location;
  const [isDropDownOpen, setIsDropDownOpen] = useState(false);
  const [selectedCircle, setSelectedCircle] = useState('Temperature');
  const [selectedButton, setSelectedButton] = useState('Next 12h');
  const [chartData, setChartData] = useState(forecast);
  const [selectedKey, setSelectedKey] = useState('temp_c');
  const [selectedColor, setSelectedColor] = useState('#2DB56A');
  const [selectedUnit, setSelectedUnit] = useState('°C');
  const [selectedScale, setSelectedScale] = useState('linear');
  const [linePosition, setLinePosition] = useState('');
  const [selectedValue, setSelectedValue] = useState(null);

  const weatherCicles = React.useMemo(
    () => [
      {
        value: currentWeather.temp_c,
        label: 'Temperature',
        color: '#2DB56A',
        unit: '°C',
        key: 'temp_c',
        scale: 'linear',
      },
      {
        value: currentWeather.humidity,
        label: 'Humidity',
        color: '#fff',
        unit: '%',
        key: 'humidity',
        scale: 'linear',
      },
      {
        value: currentWeather.dewpoint_c,
        label: 'Dew Point',
        color: '#FF453A',
        unit: '°C',
        key: 'dewpoint_c',
        scale: 'linear',
      },
      {
        value: currentWeather.wind_kph,
        label: 'Wind',
        color: '#fff',
        unit: 'kph',
        key: 'wind_kph',
        scale: 'linear',
      },
      {
        value: currentWeather.pressure_mb,
        label: 'Pressure',
        color: '#FFD60A',
        unit: 'mb',
        key: 'pressure_mb',
        scale: 'log',
      },
      {
        value: currentWeather.precip_mm,
        label: 'Rain Prec',
        color: '#fff',
        unit: 'mm',
        key: 'precip_mm',
        scale: 'log',
      },
    ],
    [currentWeather],
  );

  const weatherLinechartData = React.useMemo(
    () => [
      {
        key: 'temp_c',
        value: forecast[0]?.temp_c,
        label: 'Temperature',
        color: '#2DB56A',
        unit: '°C',
        scale: 'linear',
      },
      {
        key: 'humidity',
        value: forecast[0]?.humidity,
        label: 'Humidity',
        color: '#fff',
        unit: '%',
        scale: 'linear',
      },
      {
        key: 'dewpoint_c',
        value: forecast[0]?.dewpoint_c,
        label: 'Dew Point',
        color: '#FF453A',
        unit: '°C',
        scale: 'linear',
      },
      {
        key: 'wind_kph',
        value: forecast[0]?.wind_kph,
        label: 'Wind',
        color: '#fff',
        unit: 'kph',
        scale: 'linear',
      },
      {
        key: 'pressure_mb',
        value: forecast[0]?.pressure_mb,
        label: 'Pressure',
        color: '#FFD60A',
        unit: 'mb',
        scale: 'log',
      },
      {
        key: 'precip_mm',
        value: forecast[0]?.precip_mm,
        label: 'Rain Prec',
        color: '#fff',
        unit: 'mm',
        scale: 'log',
      },
    ],
    [forecast],
  );

  const processChartData = (data, key, scale) => {
    if (scale === 'log') {
      return data.map(item => {
        const value = item[key];
        return value <= 0 ? 0 : Math.log10(value + 1);
      });
    }
    return data.map(item => item[key]);
  };

  const formatTooltipValue = (value, scale) => {
    if (scale === 'log') {
      return (Math.pow(10, value) - 1).toFixed(2);
    }
    return value.toFixed(2);
  };

  const getFormattedTime = datetime => {
    const date = new Date(datetime);
    let hours = date.getHours();
    hours = hours % 12;
    hours = hours ? hours : 12;
    return `${hours}`;
  };

  const interpolateTime = (timeFloor, timeCeil, t) => {
    if (!timeFloor || !timeCeil) return getFormattedTime(timeFloor || timeCeil);
    const dateFloor = new Date(timeFloor);
    const dateCeil = new Date(timeCeil);
    const interpolatedTime = new Date(
      dateFloor.getTime() + (dateCeil.getTime() - dateFloor.getTime()) * t,
    );
    return getFormattedTime(interpolatedTime);
  };

  const chartOffset = wp('12.5%');
  const chartAreaWidth = chartWidth;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: (evt) => {
        const { locationX } = evt.nativeEvent;
        return locationX >= chartOffset && locationX <= chartOffset + chartAreaWidth;
      },
      onMoveShouldSetPanResponder: (evt) => {
        const { locationX } = evt.nativeEvent;
        return locationX >= chartOffset && locationX <= chartOffset + chartAreaWidth;
      },
      onPanResponderGrant: (e) => {
        handleTouch(e.nativeEvent);
      },
      onPanResponderMove: (e) => {
        handleTouch(e.nativeEvent);
      },
      onPanResponderRelease: () => { },
    }),
  ).current;

  const handleTouch = React.useCallback(
    (nativeEvent) => {
      const { locationX } = nativeEvent;
      const newX = Math.max(0, Math.min(chartAreaWidth, locationX - chartOffset));
      setLinePosition(newX);
      const dataLength = chartData.length;
      if (dataLength < 2) return;
      const fractionalIndex = (newX / chartAreaWidth) * (dataLength - 1);
      const indexFloor = Math.floor(fractionalIndex);
      const indexCeil = Math.ceil(fractionalIndex);
      const clampedIndexFloor = Math.max(0, Math.min(indexFloor, dataLength - 1));
      const clampedIndexCeil = Math.max(0, Math.min(indexCeil, dataLength - 1));
      const t = fractionalIndex - indexFloor;
      const timeFloor = chartData[clampedIndexFloor]?.time;
      const timeCeil = chartData[clampedIndexCeil]?.time;
      const selectedHour = interpolateTime(timeFloor, timeCeil, t);
      const values = weatherLinechartData.reduce((acc, item) => {
        const valueFloor = chartData[clampedIndexFloor]?.[item.key] ?? 0;
        const valueCeil = chartData[clampedIndexCeil]?.[item.key] ?? 0;
        const interpolatedValue = valueFloor + (valueCeil - valueFloor) * t;
        const transformedValue =
          item.scale === 'log'
            ? interpolatedValue <= 0
              ? 0
              : Math.log10(interpolatedValue + 1)
            : interpolatedValue;
        const formattedValue = formatTooltipValue(transformedValue, item.scale);
        acc[item.key] = {
          value: formattedValue,
          unit: item.unit,
          label: item.label,
        };
        return acc;
      }, {});
      setSelectedValue({ values, hour: selectedHour });
    },
    [chartData, weatherLinechartData, chartWidth],
  );

  const formatToReadableDate = dateString => {
    const date = new Date(dateString);
    const options = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    };
    return date.toLocaleDateString('en-US', options);
  };

  const renderCircles = weatherCicles.map((item, index) => (
    <WeatherCircle
      key={index}
      value={item.value}
      label={item.label}
      color={item.color}
      unit={item.unit}
      x="50"
      width={'30%'}
      height={'100'}
    />
  ));

  const renderDropDown = weatherLinechartData.map((item, index) => (
    <ButtonComponent
      key={index}
      color={'#fff'}
      Buttontitle={item.label}
      fontSize={13}
      onPress={() => {
        setIsDropDownOpen(false);
        setSelectedCircle(item.label);
        setSelectedKey(item.key);
        setSelectedColor(item.color);
        setSelectedUnit(item.unit);
        setSelectedScale(item.scale);
        const newChartData =
          selectedButton === 'Next 12h'
            ? forecast.slice(12, 24)
            : forecast.slice(0, 12);
        setChartData(newChartData);
        const selectedHour = getFormattedTime(
          newChartData[newChartData.length - 1]?.time,
        );
        const values = weatherLinechartData.reduce((acc, dataItem) => {
          const rawValue =
            newChartData[newChartData.length - 1]?.[dataItem.key] ?? 0;
          const transformedValue =
            dataItem.scale === 'log'
              ? rawValue <= 0
                ? 0
                : Math.log10(rawValue + 1)
              : rawValue;
          const formattedValue = formatTooltipValue(transformedValue, dataItem.scale);
          acc[dataItem.key] = {
            value: formattedValue,
            unit: dataItem.unit,
            label: dataItem.label,
          };
          return acc;
        }, {});
        setSelectedValue({ values, hour: selectedHour });
      }}
    />
  ));

  const renderWeatherButtons = ['Next 12h', 'Past 12h'].map(item => (
    <View key={item} style={{ width: wp('44%') }}>
      <ButtonComponent
        paddingHorizontal={'2.6%'}
        paddingVertical={'4%'}
        fontWeight={600}
        borderRadius={6}
        backgroundColor={item === selectedButton ? '#FFFFFF' : '#000'}
        color={item === selectedButton ? '#000' : '#ffff'}
        Buttontitle={item}
        textAlign={'center'}
        fontSize={14}
        onPress={() => {
          setSelectedButton(item);
          const newChartData =
            item === 'Next 12h'
              ? forecast.slice(12, 24)
              : forecast.slice(0, 12);
          setChartData(newChartData);
          const selectedHour = getFormattedTime(
            newChartData[newChartData.length - 1]?.time,
          );
          const values = weatherLinechartData.reduce((acc, dataItem) => {
            const rawValue =
              newChartData[newChartData.length - 1]?.[dataItem.key] ?? 0;
            const transformedValue =
              dataItem.scale === 'log'
                ? rawValue <= 0
                  ? 0
                  : Math.log10(rawValue + 1)
                : rawValue;
            const formattedValue = formatTooltipValue(transformedValue, dataItem.scale);
            acc[dataItem.key] = {
              value: formattedValue,
              unit: dataItem.unit,
              label: dataItem.label,
            };
            return acc;
          }, {});
          setSelectedValue({ values, hour: selectedHour });
        }}
      />
    </View>
  ));

  useEffect(() => {
    if (forecast && forecast.length >= 24) {
      const next12hData = forecast.slice(12, 24);
      setChartData(next12hData);
      const selectedHour = getFormattedTime(
        next12hData[next12hData.length - 1]?.time,
      );
      const values = weatherLinechartData.reduce((acc, dataItem) => {
        const rawValue =
          next12hData[next12hData.length - 1]?.[dataItem.key] ?? 0;
        const transformedValue =
          dataItem.scale === 'log'
            ? rawValue <= 0
              ? 0
              : Math.log10(rawValue + 1)
            : rawValue;
        const formattedValue = formatTooltipValue(transformedValue, dataItem.scale);
        acc[dataItem.key] = {
          value: formattedValue,
          unit: dataItem.unit,
          label: dataItem.label,
        };
        return acc;
      }, {});
      setSelectedValue({ values, hour: selectedHour });
      setSelectedButton('Next 12h');
    }
  }, [forecast, weatherLinechartData]);

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ flexGrow: 1 }}>
        <View style={styles.CarosuelDataViewStyle}>
          <View style={styles.FirstTextsView}>
            <Text style={styles.CarouselDatatextStyle}>
              {location.name}, {location.region}
            </Text>
            <Text style={styles.CarouselDatatextStyle2}>
              {formatToReadableDate(location.localtime)}
            </Text>
          </View>
          <View style={styles.SecondViewTextStyle}>
            <View style={styles.TextsViewStyle}>
              <Text style={styles.TextStyleCloudy}>
                {currentWeather.condition.text}
              </Text>
              <Text style={styles.TextTemp}>{currentWeather.temp_c}°C</Text>
              <Text style={styles.textHighLowHigh}>
                High {currentWeather.temp_c}°C Low 28°C
              </Text>
            </View>
            <Image
              source={{ uri: `https:${currentWeather.condition.icon}` }}
              style={styles.ImageVectorCaurosel}
            />
          </View>
        </View>
        <View style={styles.TempLevelView}>{renderCircles}</View>
        <Text style={[styles.weathertrendchartText, { marginTop: hp('3%') }]}>
          Weather Trend & Chart
        </Text>
        <View style={{ position: 'relative', zIndex: 3, alignSelf: 'center' }}>
          <TouchableOpacity
            style={styles.tempchartDropDown}
            onPress={() => setIsDropDownOpen(!isDropDownOpen)}>
            <Text style={styles.Temperaturetext}>{selectedCircle}</Text>
            <Image
              source={require('../../../assets/drowpDownImg.png')}
              style={styles.drowpdownimg}
            />
          </TouchableOpacity>
          {isDropDownOpen && (
            <View style={styles.dropdownOptions}>
              <View style={styles.dropdownOptionsInner}>{renderDropDown}</View>
            </View>
          )}
        </View>
        <View style={{ alignItems: 'center' }}>
          <View style={styles.timeRangeButtons}>{renderWeatherButtons}</View>
        </View>
        <View style={styles.ChartViewStyle} {...panResponder.panHandlers}>
          <LineChart
            data={{
              labels: chartData.map(item => getFormattedTime(item.time)),
              datasets: [
                {
                  data: processChartData(chartData, selectedKey, selectedScale),
                  color: () => selectedColor,
                  strokeWidth: 3,
                },
              ],
            }}
            width={screenWidth * 1}
            yAxisSuffix={selectedUnit}
            withDots={true}
            withInnerLines={true}
            withOuterLines={false}
            height={hp('45%')}
            withVerticalLines={false}
            yAxisInterval={1}
            chartConfig={{
              backgroundColor: '#000',
              backgroundGradientFrom: '#000',
              backgroundGradientTo: '#000',
              color: (opacity = 1) => selectedColor,
              labelColor: (opacity = 0.4) => `rgba(255, 255, 255, ${opacity})`,
              fillShadowGradient: selectedColor,
              fillShadowGradientOpacity: 0.5,
              decimalPlaces: 1,
              propsForDots: {
                r: '0',
                strokeWidth: '0',
                stroke: selectedColor,
              },
            }}
            verticalLabelRotation={0}
          />
          <View style={[styles.verticalLine, { left: linePosition }]} />
          <View style={styles.weatherLabelContainer}>
            {chartData.map((item, index) => {
              const condition = item.condition.text.substring(0, 10);
              return (
                <Text key={index} style={styles.weatherLabel}>
                  {condition}
                </Text>
              );
            })}
          </View>
          <View style={styles.legendContainer}>
            <View
              style={[styles.legendDot, { backgroundColor: selectedColor }]}
            />
            <View>
              {selectedValue ? (
                <>
                  <Text style={styles.TempDegreeText}>
                    {`${selectedValue.values[selectedKey]?.label}: ${selectedValue.values[selectedKey]?.value}${selectedValue.values[selectedKey]?.unit}`}
                  </Text>
                </>
              ) : (
                <Text style={styles.TempDegreeText}>Select a value</Text>
              )}
            </View>
          </View>
        </View>
        <View style={{ height: hp('25%') }} />
      </ScrollView>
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
  CarosuelDataViewStyle: {
    marginTop: hp('2%'),
    width: wp('90%'),
    borderWidth: 1,
    borderColor: '#EBEBF54D',
    borderRadius: 10,
    paddingHorizontal: hp('2%'),
    paddingVertical: hp('2%'),
    flexDirection: 'column',
    alignSelf: 'center',
  },
  FirstTextsView: {
    width: wp('82%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  CarouselDatatextStyle: {
    fontSize: wp('3.9%'),
    color: '#fff',
    fontWeight: '600',
  },
  CarouselDatatextStyle2: {
    fontSize: 14,
    color: '#EBEBF599',
  },
  SecondViewTextStyle: {
    flexDirection: 'row',
    width: '100%',
    marginTop: hp('3%'),
  },
  TextsViewStyle: {
    flexDirection: 'column',
  },
  TextStyleCloudy: {
    fontSize: 24,
    color: '#fff',
    fontWeight: '600',
  },
  TextTemp: {
    fontSize: 57,
    fontWeight: '700',
    color: '#2DB56A',
  },
  textHighLowHigh: {
    fontSize: 12,
    color: '#EBEBF599',
  },
  ImageVectorCaurosel: {
    width: hp('18%'),
    height: hp('13%'),
    marginLeft: wp('4%'),
  },
  TempLevelView: {
    width: wp('90%'),
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: hp('2%'),
    alignSelf: 'center',
  },
  weathertrendchartText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    width: wp('90%'),
    alignSelf: 'center',
  },
  tempchartDropDown: {
    width: wp('91%'),
    height: hp('4.5%'),
    borderRadius: 8,
    borderColor: '#EBEBF54D',
    borderWidth: 1,
    marginTop: hp('2%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp('4%'),
    alignItems: 'center',
    alignSelf: 'center',
  },
  Temperaturetext: {
    fontSize: 14,
    fontWeight: '700',
    color: '#fff',
  },
  drowpdownimg: {
    width: wp('3%'),
    height: hp('1%'),
  },
  dropdownOptions: {
    position: 'absolute',
    backgroundColor: '#000',
    zIndex: 2,
    top: 50,
    width: '91%',
    borderRadius: 8,
    borderColor: '#EBEBF54D',
    borderWidth: 1,
  },
  dropdownOptionsInner: {
    flexDirection: 'column',
    gap: 4,
    paddingHorizontal: wp('4%'),
    paddingVertical: hp('1%'),
  },
  timeRangeButtons: {
    flexDirection: 'row',
    gap: 4,
    marginTop: 10,
    zIndex: 2,
    borderWidth: 1,
    borderColor: '#EBEBF54D',
    borderRadius: 10,
    justifyContent: 'space-around',
    width: '91%',
    paddingVertical: hp('0.3%'),
    paddingHorizontal: wp('0.4%'),
  },
  ChartViewStyle: {
    zIndex: 1,
    alignItems: 'center',
    width: wp('100%'),
    height: hp('48%'),
    marginTop: hp('2%'),
  },
  weatherLabelContainer: {
    flexDirection: 'row',
    zIndex: 1,
    justifyContent: 'space-between',
    width: wp('85%'),
    marginTop: hp('-5.5%'),
    marginLeft: wp('9%'),
  },
  weatherLabel: {
    color: '#fff',
    fontSize: 9,
    textAlign: 'center',
  },
  legendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: hp('1%'),
  },
  legendDot: {
    height: 6,
    width: 6,
    borderRadius: 10,
  },
  verticalLine: {
    position: 'absolute',
    height: hp('36%'),
    width: 2,
    backgroundColor: 'white',
    marginLeft: wp('17%'),
  },
  TempDegreeText: {
    fontSize: 15,
    color: '#fff',
    textAlign: 'center',
  },
});

export default CurrentWeather;
