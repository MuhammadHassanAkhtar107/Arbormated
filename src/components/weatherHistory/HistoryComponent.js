import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import LineChartComponent from './LineChartComponent';
import { useSelector } from 'react-redux';
import ButtonComponent from '../elements/buttonComponent';
const HistoryComponent = () => {
  const weather = useSelector(state => state.selectedFarmWeather.weather);
  const historyWeather = weather.weatherHistory;
  const [activeButton, setActiveButton] = useState(0);
  const [temperature, setTemperature] = useState('');
  const [humidity, setHumidity] = useState('');
  const [wind, setWind] = useState('');
  const [pressure, setPressure] = useState('');
  const [rainFall, setRainFall] = useState('');
  const [moisture, setMoisture] = useState('');
  const [isdailyData, setIsDailyData] = useState([]);
  const [isDailyTemp, setIsDailyTemp] = useState('');
  const [isDailyHumidity, setIsDailyHumidity] = useState([]);
  const [IsRainFall, setIsRainFall] = useState('');
  const [isDailyWind, setIsDailyWind] = useState('');
  const [isDailyPressure, setIsDailyPressure] = useState('');
  const [showAllData, setShowAllData] = useState(false);
  const [filteredDates, setFilteredDates] = useState([]);
  const [filteredTempData, setFilteredTempData] = useState([]);
  const [filteredHumidityData, setFilteredHumidityData] = useState([]);
  const [filteredWindData, setFilteredWindData] = useState([]);
  const [filteredPressureData, setFilteredPressureData] = useState([]);
  const [filteredRainData, setFilteredRainData] = useState([]);
  const [parsedWeatherData1, setParsedWeatherData1] = useState({});
  const allForecastDates = parsedWeatherData1.forecast?.forecastday || [];
  const handleButtonpress = buttonId => {
    setActiveButton(buttonId);
    const today = new Date();
    switch (buttonId) {
      case 0:
        const todayData = allForecastDates.find(day => {
          const date = new Date(day.date);
          return date.toDateString() === today.toDateString();
        });
        if (todayData) {
          const currentHour = new Date().getHours();
          const todayHours = todayData.hour.slice(0, 24);
          let startIndex = todayHours.findIndex(hourData => {
            const hourTime = new Date(hourData.time);
            return hourTime.getHours() >= currentHour;
          });
          if (startIndex === -1) startIndex = 0;
          let fullDayHours = todayHours.slice(startIndex);
          if (fullDayHours.length < 24 && allForecastDates[1]?.hour) {
            const remaining = 24 - fullDayHours.length;
            const nextDayHours = allForecastDates[1].hour.slice(0, remaining);
            fullDayHours = fullDayHours.concat(nextDayHours);
          }
          const targetHours = [];
          for (let i = 0; i < 7; i++) {
            targetHours.push((currentHour + i * 4) % 24);
          }
          let sevenHoursData = todayHours.filter(hourData => {
            const hour = new Date(hourData.time).getHours();
            return targetHours.includes(hour);
          });
          sevenHoursData.sort((a, b) => {
            const hourA = new Date(a.time).getHours();
            const hourB = new Date(b.time).getHours();
            const normalizedA = (hourA - currentHour + 24) % 24;
            const normalizedB = (hourB - currentHour + 24) % 24;
            return normalizedA - normalizedB;
          });
          if (sevenHoursData.length < 7 && allForecastDates[1]?.hour) {
            const missingCount = 7 - sevenHoursData.length;
            const nextDayHours = allForecastDates[1].hour.filter(hourData => {
              const hour = new Date(hourData.time).getHours();
              return targetHours.includes(hour);
            });
            sevenHoursData = sevenHoursData.concat(nextDayHours.slice(0, missingCount));
            sevenHoursData.sort((a, b) => {
              const hourA = new Date(a.time).getHours();
              const hourB = new Date(b.time).getHours();
              const normalizedA = (hourA - currentHour + 24) % 24;
              const normalizedB = (hourB - currentHour + 24) % 24;
              return normalizedA - normalizedB;
            });
          }
          if (sevenHoursData.length > 0) {
            setFilteredDates(
              sevenHoursData.map(hourData => {
                const hourTime = new Date(hourData.time);
                const hours = hourTime.getHours();
                const period = hours >= 12 ? 'PM' : 'AM';
                const displayHour = hours % 12 || 12;
                return `${displayHour} ${period}`;
              })
            );
            setFilteredTempData(fullDayHours.map(h => h.temp_c || 0));
            setFilteredHumidityData(fullDayHours.map(h => h.humidity || 0));
            setFilteredWindData(fullDayHours.map(h => h.wind_kph || 0));
            setFilteredPressureData(fullDayHours.map(h => h.pressure_mb || 0));
            setFilteredRainData(fullDayHours.map(h => h.precip_mm || 0));

            if (sevenHoursData.length < 7) {
              const missingCount = 7 - sevenHoursData.length;
              const lastHour = sevenHoursData.length
                ? new Date(sevenHoursData[sevenHoursData.length - 1].time).getHours()
                : currentHour;
              let nextHour = (lastHour + 4) % 24;
              for (let i = 0; i < missingCount; i++) {
                const period = nextHour >= 12 ? 'PM' : 'AM';
                const displayHour = nextHour % 12 || 12;
                setFilteredDates(prev => [...prev, `${displayHour} ${period}`]);
                nextHour = (nextHour + 4) % 24;
              }
            }
            const avgData = {
              avgTemp: todayData.day.avgtemp_c,
              avgHumidity: todayData.day.avghumidity,
              totalRainfall: todayData.day.totalprecip_mm,
              avgWind: todayData.day.maxwind_kph,
              avgPressure:
                todayData.hour.reduce((sum, h) => sum + h.pressure_mb, 0) /
                todayData.hour.length,
            };
            updateDisplayedData(avgData);
          } else {
            setFilteredDates(
              targetHours.map(hour => {
                const period = hour >= 12 ? 'PM' : 'AM';
                const displayHour = hour % 12 || 12;
                return `${displayHour} ${period}`;
              })
            );
            setFilteredTempData(fullDayHours.map(h => h.temp_c || 0));
            setFilteredHumidityData(fullDayHours.map(h => h.humidity || 0));
            setFilteredWindData(fullDayHours.map(h => h.wind_kph || 0));
            setFilteredPressureData(fullDayHours.map(h => h.pressure_mb || 0));
            setFilteredRainData(fullDayHours.map(h => h.precip_mm || 0));
            const avgData = {
              avgTemp: todayData.day.avgtemp_c,
              avgHumidity: todayData.day.avghumidity,
              totalRainfall: todayData.day.totalprecip_mm,
              avgWind: todayData.day.maxwind_kph,
              avgPressure:
                todayData.hour.reduce((sum, h) => sum + h.pressure_mb, 0) /
                todayData.hour.length,
            };
            updateDisplayedData(avgData);
          }
        } else {
          const currentHour = new Date().getHours();
          const targetHours = [];
          for (let i = 0; i < 7; i++) {
            targetHours.push((currentHour + i * 4) % 24);
          }
          setFilteredDates(
            targetHours.map(hour => {
              const period = hour >= 12 ? 'PM' : 'AM';
              const displayHour = hour % 12 || 12;
              return `${displayHour} ${period}`;
            })
          );
          setFilteredTempData(Array(24).fill(0));
          setFilteredHumidityData(Array(24).fill(0));
          setFilteredWindData(Array(24).fill(0));
          setFilteredPressureData(Array(24).fill(0));
          setFilteredRainData(Array(24).fill(0));
          updateDisplayedData({
            avgTemp: 0,
            avgHumidity: 0,
            totalRainfall: 0,
            avgWind: 0,
            avgPressure: 0,
          });
        }
        break;
      case 1:
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(today.getDate() - 7);
        const weekData = allForecastDates.filter(day => {
          const date = new Date(day.date);
          return date >= sevenDaysAgo && date <= today;
        });
        setFilteredDates(
          weekData.map(day => {
            const date = new Date(day.date);
            return date.toLocaleString('default', {
              day: 'numeric',
              month: 'short',
            });
          }),
        );
        setFilteredTempData(weekData.map(d => d.day.avgtemp_c));
        setFilteredHumidityData(weekData.map(d => d.day.avghumidity));
        setFilteredWindData(weekData.map(d => d.day.maxwind_kph));
        setFilteredPressureData(
          weekData.map(d => {
            const pressures = d.hour.map(h => h.pressure_mb);
            return pressures.reduce((a, b) => a + b, 0) / pressures.length;
          }),
        );
        setFilteredRainData(weekData.map(d => d.day.totalprecip_mm));
        const sevenDayAvg = {
          avgTemp:
            weekData.reduce((sum, d) => sum + d.day.avgtemp_c, 0) /
            weekData.length,
          avgHumidity:
            weekData.reduce((sum, d) => sum + d.day.avghumidity, 0) /
            weekData.length,
          totalRainfall: weekData.reduce(
            (sum, d) => sum + d.day.totalprecip_mm,
            0,
          ),
          avgWind:
            weekData.reduce((sum, d) => sum + d.day.maxwind_kph, 0) /
            weekData.length,
          avgPressure:
            weekData.reduce((sum, d) => {
              const dayAvg =
                d.hour.reduce((a, b) => a + b.pressure_mb, 0) / d.hour.length;
              return sum + dayAvg;
            }, 0) / weekData.length,
        };
        updateDisplayedData(sevenDayAvg);
        break;
      case 2: {
        const oneMonthAgo = new Date();
        oneMonthAgo.setDate(today.getDate() - 30);
        let monthData = allForecastDates.filter(day => {
          const date = new Date(day.date);
          return date >= oneMonthAgo && date <= today;
        });

        if (monthData.length === 0) {
          setFilteredDates(['26 Apr', '1 May', '6 May', '11 May', '16 May', '21 May', '26 May']);
          setFilteredTempData(Array(30).fill(0));
          setFilteredHumidityData(Array(30).fill(0));
          setFilteredWindData(Array(30).fill(0));
          setFilteredPressureData(Array(30).fill(0));
          setFilteredRainData(Array(30).fill(0));
          updateDisplayedData({
            avgTemp: 0,
            avgHumidity: 0,
            totalRainfall: 0,
            avgWind: 0,
            avgPressure: 0,
          });
        } else {
          // Sort chronologically
          const sortedData = monthData.sort((a, b) => new Date(a.date) - new Date(b.date));

          // Prepare 30 days of data
          setFilteredTempData(sortedData.map(d => d.day?.avgtemp_c || 0));
          setFilteredHumidityData(sortedData.map(d => d.day?.avghumidity || 0));
          setFilteredWindData(sortedData.map(d => d.day?.maxwind_kph || 0));
          setFilteredPressureData(
            sortedData.map(d => {
              const pressures = d.hour || [];
              return pressures.length > 0
                ? pressures.reduce((sum, h) => sum + h.pressure_mb, 0) / pressures.length
                : 0;
            }),
          );
          setFilteredRainData(sortedData.map(d => d.day?.totalprecip_mm || 0));

          // Generate 7 evenly spaced labels
          const totalDays = sortedData.length;
          const labelIndices = Array.from({ length: 7 }, (_, i) => Math.round((i * (totalDays - 1)) / 6));
          setFilteredDates(
            labelIndices.map(index => {
              const date = new Date(sortedData[index].date);
              return date.toLocaleString('default', { day: 'numeric', month: 'short' });
            }),
          );
          if (sortedData.length < 30) {
            const missingDays = 30 - sortedData.length;
            setFilteredTempData(prev => [...prev, ...Array(missingDays).fill(0)]);
            setFilteredHumidityData(prev => [...prev, ...Array(missingDays).fill(0)]);
            setFilteredWindData(prev => [...prev, ...Array(missingDays).fill(0)]);
            setFilteredPressureData(prev => [...prev, ...Array(missingDays).fill(0)]);
            setFilteredRainData(prev => [...prev, ...Array(missingDays).fill(0)]);
          }
          // Calculate averages over all 30 days
          const monthAvg = {
            avgTemp: sortedData.length > 0
              ? sortedData.reduce((sum, d) => sum + (d.day?.avgtemp_c || 0), 0) / sortedData.length
              : 0,
            avgHumidity: sortedData.length > 0
              ? sortedData.reduce((sum, d) => sum + (d.day?.avghumidity || 0), 0) / sortedData.length
              : 0,
            totalRainfall: sortedData.length > 0
              ? sortedData.reduce((sum, d) => sum + (d.day?.totalprecip_mm || 0), 0)
              : 0,
            avgWind: sortedData.length > 0
              ? sortedData.reduce((sum, d) => sum + (d.day?.maxwind_kph || 0), 0) / sortedData.length
              : 0,
            avgPressure: sortedData.length > 0
              ? sortedData.reduce((sum, d) => {
                const pressures = d.hour || [];
                const dayAvg = pressures.length > 0
                  ? pressures.reduce((a, h) => a + h.pressure_mb, 0) / pressures.length
                  : 0;
                return sum + dayAvg;
              }, 0) / sortedData.length
              : 0,
          };
          updateDisplayedData(monthAvg);
        }
        break;
      }
    }
  };
  useEffect(() => {
    if (allForecastDates.length > 0) {
      handleButtonpress(0);
    }
  }, [allForecastDates]);
  const getWeatherData = async () => {
    try {
      const weatherHistory = historyWeather;
      if (weatherHistory) {
        setParsedWeatherData1(weatherHistory);
        const forecastDays = weatherHistory.forecast?.forecastday || [];
        const reversedDays = [...forecastDays].reverse();
        const dailyAverages = reversedDays.map(day => {
          const hours = day.hour || [];
          const avgTemp = day.day?.avgtemp_c || 0;
          const avgHumidity = day.day?.avghumidity || 0;
          const totalRainfall = day.day?.totalprecip_mm || 0;
          const avgWind = day.day?.maxwind_kph || 0;
          const avgPressure =
            hours.length > 0
              ? hours.reduce((sum, hour) => sum + hour.pressure_mb, 0) / hours.length
              : 0;
          return {
            date: day.date,
            avgTemp: parseFloat(avgTemp.toFixed(1)),
            avgHumidity: parseFloat(avgHumidity.toFixed(1)),
            totalRainfall: parseFloat(totalRainfall.toFixed(1)),
            avgWind: parseFloat(avgWind.toFixed(1)),
            avgPressure: parseFloat(avgPressure.toFixed(1)),
          };
        });
        setIsDailyData(dailyAverages.map(day => day.date));
        setIsDailyTemp(dailyAverages.map(day => day.avgTemp));
        setIsDailyHumidity(dailyAverages.map(day => day.avgHumidity));
        setIsRainFall(dailyAverages.map(day => day.totalRainfall));
        setIsDailyWind(dailyAverages.map(day => day.avgWind));
        setIsDailyPressure(dailyAverages.map(day => day.avgPressure));
        handleButtonpress(1);
        if (dailyAverages.length > 0) {
          updateDisplayedData(dailyAverages[0]);
        }
      }
    } catch (error) {
      console.error('Error processing weather data:', error);
    }
  };
  useEffect(() => {
    getWeatherData();
  }, []);
  const updateDisplayedData = data => {
    setTemperature(data.avgTemp.toFixed(1));
    setRainFall(data.totalRainfall.toFixed(1));
    setHumidity(data.avgHumidity.toFixed(1));
    setWind(data.avgWind.toFixed(1));
    setPressure(data.avgPressure.toFixed(1));
  };
  const dailyData = isdailyData?.map((date, index) => ({
    date: [date],
    values: [
      [isDailyTemp[index]],
      [isDailyHumidity[index]],
      [IsRainFall[index]],
      [isDailyWind[index]],
      [isDailyPressure[index]],
    ],
  })) || [];
  const HistoryWatherData = [
    {
      imageScr: require('../../../assets/TemperatureIcon.png'),
      itemText: 'Avg. Temp',
      totalAveg: temperature,
      signName: '°C',
      borderColor: 'rgba(84, 84, 88, 0.65)',
      insideText: '#fff',
    },
    {
      imageScr: require('../../../assets/WeatherRaining.png'),
      itemText: 'Total Rainfal',
      totalAveg: rainFall,
      signName: 'mm',
      borderColor: 'rgba(84, 84, 88, 0.65)',
      insideText: '#fff',
    },
    {
      imageScr: require('../../../assets/HumidityBold.png'),
      itemText: 'Avg. Humidity',
      totalAveg: humidity,
      signName: '%',
      borderColor: 'rgba(84, 84, 88, 0.65)',
      insideText: '#fff',
    },
    {
      imageScr: require('../../../assets/WindIcon.png'),
      itemText: 'Avg. Wind',
      totalAveg: wind,
      signName: '°C',
      borderColor: 'rgba(84, 84, 88, 0.65)',
      insideText: '#fff',
    },
    {
      imageScr: require('../../../assets/moisture-White.png'),
      itemText: 'Avg. Moisture',
      totalAveg: moisture,
      signName: '%',
      borderColor: 'rgba(84, 84, 88, 0.65)',
      insideText: '#fff',
    },
    {
      imageScr: require('../../../assets/pressureActiveAlert.png'),
      itemText: 'Avg. Pressure',
      totalAveg: pressure,
      signName: 'hpa',
      borderColor: 'rgba(255, 214, 10, 1)',
      insideText: 'rgba(255, 214, 10, 1)',
    },
  ];
  const chunkArray = (arr, size) =>
    arr.reduce(
      (acc, _, i) => (i % size === 0 ? [...acc, arr.slice(i, i + size)] : acc),
      [],
    );
  const chunkedWeatherCircles = chunkArray(HistoryWatherData, 3);
  const renderCircles = chunkedWeatherCircles.map((group, groupIndex) => (
    <View
      key={groupIndex}
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: hp('1%'),
      }}>
      {group.map(item => (
        <View style={[styles.detailView1, { borderColor: item.borderColor }]}>
          <Image source={item.imageScr} style={styles.TempIconImg} />
          <Text style={styles.avgTextStyle}>{item.itemText}</Text>
          <Text style={[styles.numbersTextStyle, { color: item.insideText }]}>
            {item.totalAveg}
          </Text>
          <Text style={styles.avgTextStyle}>{item.signName}</Text>
        </View>
      ))}
    </View>
  ));
  const daysNumb = [
    {
      dayIs: '1D'
    },
    {
      dayIs: '7D'
    },
    {
      dayIs: '1M'
    }
  ]
  const historicalImage = [
    {
      image: require('../../../assets/TemperatureIcon.png'),
    },
    {
      image: require('../../../assets/HumidityBold.png')
    },
    {
      image: require('../../../assets/WeatherRaining.png')
    },
    {
      image: require('../../../assets/WindIcon.png')
    },
    {
      image: require('../../../assets/PressureIcon.png')
    },
  ];
  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled={true}
        contentContainerStyle={styles.scrollContainer}>
        <View style={styles.innerdaysViewStyle}>
          {daysNumb.map((item, index) =>
            <TouchableOpacity
              onPress={() => handleButtonpress(index)}
              style={[
                styles.buttonViewUper,
                {
                  backgroundColor: activeButton === index ? '#FFFFFF' : 'transparent',
                },
              ]}>
              <Text
                style={[
                  styles.buttonTextUper,
                  { color: activeButton === index ? '#000' : '#fff' },
                ]}>
                {item.dayIs}
              </Text>
            </TouchableOpacity>)}
        </View>
        <View
          style={{
            width: wp('90%'),
            marginTop: hp('1%'),
            alignSelf: 'center',
          }}>
          {renderCircles}
        </View>
        <Text style={styles.weathertrendchartText1}>History Trend & Chart</Text>
        <LineChartComponent
          humidityApiData={filteredHumidityData}
          TemperatureApiData={filteredTempData}
          WindApiData={filteredWindData}
          PressureApiData={filteredPressureData}
          SoilMoistureApiData={filteredRainData}
          ChartBottomDate={filteredDates}
          HandleButtonPress={activeButton}
        />
        <Text style={styles.HistoricalText}>Historical Weather Table</Text>
        <View style={[styles.rowViewStyle, { marginTop: hp('2%') }]}>
          <Text style={styles.DateTextstyle}>Date</Text>
          <View style={[styles.ImagesViewStyle, { paddingLeft: wp('2%') }]}>
            {historicalImage.map((item, index) =>
              <Image
                key={index}
                source={item.image}
                style={styles.TempIconImg}
              />)}
          </View>
        </View>
        <View style={styles.ViewLineStyle} />
        {dailyData
          .slice(0, showAllData ? dailyData.length : 10)
          .map((item, index) => (
            <View key={index}>
              <View style={styles.rowViewStyle}>
                <Text style={styles.DateTextstyle}>{item.date}</Text>
                <View style={styles.ImagesViewStyle}>
                  {item.values.map((value, i) => (
                    <Text key={i} style={styles.dateNexRightext}>
                      {value}
                    </Text>
                  ))}
                </View>
              </View>
              <View style={styles.ViewLineStyle} />
            </View>
          ))}
        <ButtonComponent
          width={wp('90%')}
          borderRadius={wp('3%')}
          borderWidth={1}
          borderColor={'rgba(235, 235, 245, 0.3)'}
          Buttontitle={showAllData ? 'See less data' : 'See more data:'}
          color={'#fff'}
          padding={10}
          marginTop={hp('2%')}
          fontSize={wp('3.9%')}
          iconImage={require('../../../assets/SeeMoreRightMoveArrow.png')}
          flexDirection={'row'}
          justifyContent={'center'}
          onPress={() => setShowAllData(!showAllData)}
        />
        <View style={{ height: hp('27%') }} />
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
  scrollContainer: {
    flexGrow: 1,
    width: wp('100%'),
    alignItems: 'center'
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
    paddingHorizontal: 1,
    paddingVertical: 3,
  },
  buttonTextUper: {
    fontSize: 14,
    color: '#669839',
    alignSelf: 'center',
    textAlign: 'center',
    fontWeight: '600',
  },
  buttonViewUper: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0)',
    borderRadius: 4,
    paddingVertical: wp('1%'),
    paddingHorizontal: wp('12%'),
  },
  detailView1: {
    width: wp('27%'),
    height: hp('18%'),
    borderWidth: 1,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 3,
    marginTop: '2%',
  },
  avgTextStyle: {
    fontSize: wp('2.8%'),
    color: 'rgba(235, 235, 245, 0.6)',
  },
  numbersTextStyle: {
    fontSize: wp('6.6%'),
    fontWeight: '600',
  },
  weathertrendchartText1: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginTop: hp('3%'),
    width: wp('90%')
  },
  HistoricalText: {
    fontSize: wp('4.5%'),
    color: '#fff',
    fontWeight: '600',
    marginTop: hp('3%'),
    width: wp('90%')
  },
  Datetext: {
    fontSize: wp('3.4%'),
    color: '#fff',
  },
  rowViewStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: hp('1.5%'),
    width: wp('90%')
  },
  TempIconImg: {
    width: wp('5%'),
    height: hp('2.5%'),
    resizeMode: 'contain',
    marginBottom: hp('1%'),
  },
  ImagesViewStyle: {
    width: wp('65%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  DateTextstyle: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '600',
  },
  dateNexRightext: {
    fontSize: wp('3.9%'),
    color: 'rgba(235, 235, 245, 0.6)',
    textAlign: 'center',
    width: wp('13%'),
  },
  ViewLineStyle: {
    width: wp('90%'),
    height: hp('0.1'),
    backgroundColor: '#545458A6',
    marginTop: hp('1.5%'),
  },
});
export default HistoryComponent;
