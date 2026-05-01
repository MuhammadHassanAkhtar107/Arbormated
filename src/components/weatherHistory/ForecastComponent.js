import React, { useState, useEffect, memo } from 'react';
import {
  View,
  Text,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';
import Svg, { Path, Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import LineChartForecastComponent from './LinechartForecastComponent';
import { useSelector } from 'react-redux';

const { width } = Dimensions.get('window');
const RADIUS = wp('40%');
const CENTER_X = width / 2;
const CENTER_Y = RADIUS + hp('3%');

const WeatherItem = memo(({ time, icon, temp, isActive, onPress }) => (
  <TouchableOpacity
    style={[styles.weatherItemView, isActive && styles.weatherItemActive]}
    onPress={onPress}>
    <Text style={styles.weatherTimeText}>{time}</Text>
    <Image source={{ uri: icon }} style={styles.weatherImage} />
    <Text style={styles.weatherTemText}>{temp}°</Text>
  </TouchableOpacity>
));

const UpcomingDay = memo(
  ({ day, condition, icon, temp, pressure, humidity, wind }) => (
    <View style={styles.upcomingMainView}>
      <View style={{ width: wp('30%') }}>
        <Text style={styles.daysTextStyle}>{day}</Text>
        <Text style={styles.weatherConditionTxt}>{condition}</Text>
      </View>
      <View style={styles.upcomingMainView2}>
        <Image source={{ uri: icon }} style={styles.weatherImage} />
        <Text style={styles.degreeTextStyle}>{temp}°</Text>
        <Text style={styles.secPercentConditionTxt}>{wind} kph</Text>
      </View>
    </View>
  ),
);

const ForecastComponent = () => {
  const weather = useSelector(state => state.selectedFarmWeather.weather);
  const weatherForecast = weather.weatherForecast.forecast;
  console.log('Forecast: ', weatherForecast)
  const weatherCurrent = weather.currentWeather.current;
  const location = weather.currentWeather.location;
  const [currentTime, setCurrentTime] = useState(new Date());
  const [temperature, setTemperature] = useState(20);
  const [changeBG, setChangeBG] = useState(null);
  const [activeButton, setActiveButton] = useState(1);
  const [isCity, setIsCity] = useState(null);
  const [isState, setIsState] = useState(null);
  const [sunriseTime, setSunriseTime] = useState(null);
  const [sunsetTime, setSunsetTime] = useState(null);
  const [sunriseTime1, setSunriseTime1] = useState(null);
  const [sunsetTime1, setSunsetTime1] = useState(null);
  const [isBottomchartDate, setIsBottomchartDate] = useState([]);
  const [parsedWeatherData1, setParsedWeatherData1] = useState({});
  const [filteredWeatherData, setFilteredWeatherData] = useState({
    temperature: [],
    humidity: [],
    wind: [],
    pressure: [],
    rain: [],
  });
  const allForecastDates = parsedWeatherData1.forecast?.forecastday || [];
  const hourlyWeather = (() => {
    let twelveHoursData = [];
    const currentHour = new Date().getHours();
    const todayHours = weatherForecast?.forecastday?.[0]?.hour?.slice(0, 24) || [];
    let startIndex = todayHours.findIndex(hourData => {
      const hourTime = new Date(hourData.time);
      return hourTime.getHours() >= currentHour;
    });
    if (startIndex === -1) {
      startIndex = 0;
      twelveHoursData = [];
    } else {
      twelveHoursData = todayHours.slice(startIndex, startIndex + 24);
    }
    if (twelveHoursData.length < 24 && weatherForecast?.forecastday?.[1]?.hour) {
      const nextDayHours = weatherForecast.forecastday[1].hour.slice(0, 24 - twelveHoursData.length);
      twelveHoursData = [...twelveHoursData, ...nextDayHours];
    }
    return twelveHoursData.map((hour, index) => ({
      time: new Date(hour.time).toLocaleTimeString([], {
        hour: 'numeric',
        hour12: true,
      }).replace(/:\d{2}\s/, ''),
      temp_c: hour.temp_c,
      icon: `https:${hour.condition.icon}`,
      index,
    }));
  })();

  useEffect(() => {
    if (weatherForecast?.forecastday?.[0]?.astro) {
      setSunriseTime1(weatherForecast.forecastday[0].astro.sunrise);
      setSunsetTime1(weatherForecast.forecastday[0].astro.sunset);
      setSunriseTime(weatherForecast.forecastday[0].astro.sunrise);
      setSunsetTime(weatherForecast.forecastday[0].astro.sunset);
    }
    if (location) {
      setIsCity(location.name);
      setIsState(location.region);
    }
  }, [location]);

  useEffect(() => {
    if (weatherForecast) {
      setParsedWeatherData1({ forecast: weatherForecast });
    }
  }, [weatherForecast]);

  useEffect(() => {
    setTemperature(weatherCurrent.temp_c);
  }, [weatherForecast]);

  const handleButtonpress = async buttonId => {
    setActiveButton(buttonId);
    const today = new Date();
    let filteredDates = [];
    let tempData = [];
    let humidityData = [];
    let windData = [];
    let pressureData = [];
    let rainData = [];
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
            return hourTime.getHours() === currentHour;
          });
          if (startIndex === -1) startIndex = 0;
          let fullDayHours = todayHours.slice(startIndex);
          if (fullDayHours.length < 24 && allForecastDates[1]?.hour) {
            const remaining = 24 - fullDayHours.length;
            const nextDayHours = allForecastDates[1].hour.slice(0, remaining);
            fullDayHours = fullDayHours.concat(nextDayHours);
          }
          let sevenHourHours = [];
          for (let i = 0; i < 7; i++) {
            const index = i * 4;
            if (index < fullDayHours.length) {
              sevenHourHours.push(fullDayHours[index]);
            } else if (allForecastDates[1]?.hour) {
              const nextDayIndex = index - fullDayHours.length;
              if (nextDayIndex < allForecastDates[1].hour.length) {
                sevenHourHours.push(allForecastDates[1].hour[nextDayIndex]);
              } else {
                sevenHourHours.push(null);
              }
            } else {
              sevenHourHours.push(null);
            }
          }
          filteredDates = sevenHourHours.map((hourData, i) => {
            if (!hourData) {
              const hour = (currentHour + i * 4) % 24;
              const period = hour >= 12 ? 'PM' : 'AM';
              const displayHour = hour % 12 || 12;
              return `${displayHour} ${period}`;
            }
            const hourTime = new Date(hourData.time);
            const hours = hourTime.getHours();
            const period = hours >= 12 ? 'PM' : 'AM';
            const displayHour = hours % 12 || 12;
            return `${displayHour} ${period}`;
          });
          tempData = fullDayHours.map(h => h.temp_c);
          humidityData = fullDayHours.map(h => h.humidity);
          windData = fullDayHours.map(h => h.wind_kph);
          pressureData = fullDayHours.map(h => h.pressure_mb);
          rainData = fullDayHours.map(h => h.precip_mm);
          const missingCount = 24 - fullDayHours.length;
          if (missingCount > 0) {
            for (let i = 0; i < missingCount; i++) {
              const nextHour = (currentHour + fullDayHours.length + i) % 24;
              const period = nextHour >= 12 ? 'PM' : 'AM';
              const displayHour = nextHour % 12 || 12;
              filteredDates.push(`${displayHour} ${period}`);
              tempData.push(0);
              humidityData.push(0);
              windData.push(0);
              pressureData.push(0);
              rainData.push(0);
            }
          }
        } else {
          const currentHour = new Date().getHours();
          filteredDates = [];
          for (let i = 0; i < 24; i++) {
            const hour = (currentHour + i) % 24;
            const period = hour >= 12 ? 'PM' : 'AM';
            const displayHour = hour % 12 || 12;
            filteredDates.push(`${displayHour} ${period}`);
          }
          tempData = Array(24).fill(0);
          humidityData = Array(24).fill(0);
          windData = Array(24).fill(0);
          pressureData = Array(24).fill(0);
          rainData = Array(24).fill(0);
        }
        break;
      case 1:
        const sevenDaysFromNow = new Date();
        sevenDaysFromNow.setDate(today.getDate() + 7);
        const weekData = allForecastDates.filter(day => {
          const date = new Date(day.date);
          return date >= today && date <= sevenDaysFromNow;
        });
        if (weekData.length > 0) {
          filteredDates = weekData.map(day => {
            const date = new Date(day.date);
            return date.toLocaleString('default', {
              day: 'numeric',
              month: 'short',
            });
          });
          tempData = weekData.map(d => d.day.avgtemp_c);
          humidityData = weekData.map(d => d.day.avghumidity);
          windData = weekData.map(d => d.day.maxwind_kph);
          pressureData = weekData.map(d => {
            const pressures = d.hour.map(h => h.pressure_mb);
            return pressures.reduce((a, b) => a + b, 0) / pressures.length;
          });
          rainData = weekData.map(d => d.day.totalprecip_mm);
        } else {
          filteredDates = ['No Data'];
          tempData = [0];
          humidityData = [0];
          windData = [0];
          pressureData = [0];
          rainData = [0];
        }
        break;
      case 2: {
        const elevenDaysFromNow = new Date();
        elevenDaysFromNow.setDate(today.getDate() + 11);
        const elevenDayData = allForecastDates.filter(day => {
          const date = new Date(day.date);
          return date >= today && date <= elevenDaysFromNow;
        });
        if (elevenDayData.length > 0) {
          const sortedData = elevenDayData.sort((a, b) => new Date(a.date) - new Date(b.date));
          tempData = sortedData.map(d => d.day.avgtemp_c);
          humidityData = sortedData.map(d => d.day.avghumidity);
          windData = sortedData.map(d => d.day.maxwind_kph);
          pressureData = sortedData.map(day => {
            const pressures = day.hour.map(h => h.pressure_mb);
            return pressures.reduce((sum, val) => sum + val, 0) / pressures.length;
          });
          rainData = sortedData.map(d => d.day.totalprecip_mm);
          const totalDays = sortedData.length;
          const labelIndices = Array.from({ length: 7 }, (_, i) => Math.round((i * (totalDays - 1)) / 6));
          filteredDates = labelIndices.map(index => {
            const date = new Date(sortedData[index].date);
            return date.toLocaleString('default', { day: 'numeric', month: 'short' });
          });
          if (sortedData.length < 11) {
            const missingDays = 11 - sortedData.length;
            for (let i = 0; i < missingDays; i++) {
              const date = new Date(today);
              date.setDate(today.getDate() + sortedData.length + i);
              tempData.push(0);
              humidityData.push(0);
              windData.push(0);
              pressureData.push(0);
              rainData.push(0);
            }
          }
        } else {
          filteredDates = ['26 May', '28 May', '30 May', '1 Jun', '2 Jun', '4 Jun', '5 Jun'];
          tempData = Array(11).fill(0);
          humidityData = Array(11).fill(0);
          windData = Array(11).fill(0);
          pressureData = Array(11).fill(0);
          rainData = Array(11).fill(0);
        }
        break;
      }
    }
    setIsBottomchartDate(filteredDates);
    setFilteredWeatherData({
      temperature: tempData,
      humidity: humidityData,
      wind: windData,
      pressure: pressureData,
      rain: rainData,
    });
  };
  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (allForecastDates.length > 0) {
      handleButtonpress(0);
    }
  }, [allForecastDates]);

  const convertToDecimalHour = timeStr => {
    if (!timeStr) return 0;
    const [time, modifier] = timeStr.split(' ');
    let [hours, minutes] = time.split(':').map(Number);
    if (modifier === 'PM' && hours !== 12) hours += 12;
    if (modifier === 'AM' && hours === 12) hours = 0;
    return hours + minutes / 60;
  };

  const getDotPosition = () => {
    const currentHour = currentTime.getHours() + currentTime.getMinutes() / 60;
    const sunriseDecimal = convertToDecimalHour(sunriseTime);
    const sunsetDecimal = convertToDecimalHour(sunsetTime);
    const progress = Math.max(
      0,
      Math.min(
        1,
        (currentHour - sunriseDecimal) / (sunsetDecimal - sunriseDecimal),
      ),
    );
    const angle = Math.PI * progress;
    return {
      x: CENTER_X - RADIUS * Math.cos(angle),
      y: CENTER_Y - RADIUS * Math.sin(angle),
    };
  };
  const dotPosition = sunriseTime1 && sunsetTime1 ? getDotPosition() : null;

  const daysNumb = [
    { dayIs: '1D' },
    { dayIs: '7D' },
    { dayIs: '11D' },
  ];

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollViewContent}
        style={styles.stationsView}>
        <View style={styles.firstTextsView}>
          <Text style={styles.carouselDataTextStyle}>
            {isCity || 'Unknown'}, {isState || 'Unknown'}
          </Text>
          <Text style={styles.carouselDataTextStyle2}>
            {currentTime.toLocaleDateString('en-US', {
              weekday: 'long',
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            })}
          </Text>
        </View>
        <View style={styles.sunArcContainer}>
          <Svg width={wp('100%')} height={wp('32%')}>
            <Defs>
              <LinearGradient id="grad" x1="100%" y1="-5%" x2="100%" y2="40%">
                <Stop offset="0%" stopColor="rgba(255, 230, 108, 0.4)" />
                <Stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
              </LinearGradient>
            </Defs>
            <Path
              d={`M ${CENTER_X - RADIUS},${CENTER_Y} A ${RADIUS},${RADIUS} 0 0 1 ${CENTER_X + RADIUS},${CENTER_Y} L ${CENTER_X + RADIUS},${CENTER_Y + 50} L ${CENTER_X - RADIUS},${CENTER_Y + 50} Z`}
              fill="url(#grad)"
            />
            <Path
              d={`M ${CENTER_X - RADIUS},${CENTER_Y} A ${RADIUS},${RADIUS} 0 0 1 ${CENTER_X + RADIUS},${CENTER_Y}`}
              stroke="white"
              strokeWidth="2"
              fill="none"
            />
            {dotPosition && (
              <Circle cx={dotPosition.x} cy={dotPosition.y} r="10" fill="white" />
            )}
            <Circle cx={'12.4%'} cy={'97.6%'} r="3" fill="white" />
            <Circle cx={'87.6%'} cy={'97.6%'} r="3" fill="white" />
          </Svg>
          <View style={styles.tempTimeStyle}>
            <Text style={styles.temperatureText}>{temperature}°</Text>
          </View>
          <View style={styles.sunTimesContainer}>
            <View>
              <Text style={styles.sunText}>Sunrise</Text>
              <Text style={styles.timeText}>{sunriseTime1 || '--'}</Text>
            </View>
            <View>
              <Text style={styles.textNowStyles}>Now</Text>
              <Text style={styles.timeText}>
                {currentTime.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </Text>
            </View>
            <View>
              <Text style={styles.sunText}>Sunset</Text>
              <Text style={styles.timeText}>{sunsetTime1 || '--'}</Text>
            </View>
          </View>
        </View>
        <View style={[styles.viewLineStyle, styles.marginTop3]} />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.stationsView2}>
          {hourlyWeather.map((item, index) => (
            <WeatherItem
              key={`${item.time}-${index}`}
              time={item.time}
              icon={item.icon}
              temp={
                index === 0
                  ? weatherForecast?.forecastday?.[0]?.day?.temp_c || item.temp_c
                  : item.temp_c
              }
              isActive={changeBG === index + 1}
              onPress={() => setChangeBG(index + 1)}
            />
          ))}
        </ScrollView>
        <Text style={styles.weatherTrendChartText1}>
          Forecast Trend & Chart
        </Text>
        <View style={styles.innerdaysViewStyle}>
          {daysNumb.map((item, index) => (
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
            </TouchableOpacity>
          ))}
        </View>
        <LineChartForecastComponent
          humidityApiData={filteredWeatherData.humidity}
          TemperatureApiData={filteredWeatherData.temperature}
          WindApiData={filteredWeatherData.wind}
          PressureApiData={filteredWeatherData.pressure}
          SoilMoistureApiData={filteredWeatherData.rain}
          ChartBottomDate={isBottomchartDate}
          HandleButtonPress={activeButton}
        />
        <Text style={styles.upcomingText}>Upcoming Weather</Text>
        {weatherForecast?.forecastday?.slice(1, 14).map((day, index) => (
          <React.Fragment key={day.date}>
            <UpcomingDay
              day={new Date(day.date).toLocaleString('en-US', {
                weekday: 'short',
                day: 'numeric',
                month: 'short',
              })}
              condition={day.day.condition.text}
              icon={`https:${day.day.condition.icon}`}
              temp={day.day.avgtemp_c.toFixed(1)}
              wind={day.day.maxwind_kph.toFixed(1)}
            />
            <View style={styles.viewLineStyle} />
          </React.Fragment>
        ))}
        <View style={styles.bottomSpacer} />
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
  scrollViewContent: {
    flexGrow: 1,
    alignItems: 'center'
  },
  stationsView: {
    width: wp('100%'),

  },
  firstTextsView: {
    width: wp('90%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp('1.5%'),
  },
  carouselDataTextStyle: {
    fontSize: wp('3.9%'),
    color: '#fff',
    fontWeight: '600',
  },
  carouselDataTextStyle2: {
    fontSize: wp('3.4%'),
    color: '#EBEBF599',
  },
  sunArcContainer: {
    alignItems: 'center',
    width: wp('90%'),
  },
  tempTimeStyle: {
    width: wp('40%'),
    position: 'absolute',
    marginTop: hp('7%'),
    alignItems: 'center',
  },
  temperatureText: {
    fontSize: hp('5%'),
    fontWeight: '700',
    color: 'white',
  },
  sunTimesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: wp('89%'),
  },
  sunText: {
    fontSize: wp('2.8%'),
    color: 'rgba(235, 235, 245, 0.6)',
    textAlign: 'center',
  },
  timeText: {
    fontSize: wp('3.9%'),
    color: 'white',
    fontWeight: '600',
  },
  textNowStyles: {
    color: 'rgba(235, 235, 245, 0.6)',
    fontSize: wp('3%'),
    textAlign: 'center',
  },
  viewLineStyle: {
    width: wp('90%'),
    height: hp('0.1%'),
    backgroundColor: '#545458A6',
  },
  marginTop3: {
    marginTop: hp('3%'),
  },
  stationsView2: {
    width: wp('90%'),
    marginTop: hp('2%'),
  },
  weatherItemView: {
    flexDirection: 'column',
    width: wp('20%'),
    height: hp('15%'),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: wp('2%'),
  },
  weatherItemActive: {
    backgroundColor: 'rgba(28, 28, 30, 1)',
  },
  weatherTimeText: {
    fontSize: wp('3%'),
    color: 'rgba(235, 235, 245, 0.6)',
  },
  weatherImage: {
    width: wp('10%'),
    height: hp('7%'),
    resizeMode: 'contain',
  },
  weatherTemText: {
    fontSize: wp('4.5%'),
    color: '#fff',
    fontWeight: '600',
  },
  weatherTrendChartText1: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginTop: hp('3%'),
    width: wp('90%')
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
  upcomingText: {
    width: wp('90%'),
    fontSize: wp('4.5%'),
    color: '#fff',
    fontWeight: '600',
    marginTop: hp('3%'),
  },
  upcomingMainView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: wp('90%'),
    marginTop: hp('1%'),
  },
  upcomingMainView2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: wp('60%'),
  },
  daysTextStyle: {
    fontSize: wp('3.9%'),
    color: '#fff',
    fontWeight: '600',
  },
  weatherConditionTxt: {
    fontSize: wp('3.3%'),
    color: 'rgba(235, 235, 245, 0.6)',
  },
  degreeTextStyle: {
    fontSize: hp('2.1%'),
    color: '#fff',
    fontWeight: '400',
  },
  secPercentConditionTxt: {
    fontSize: hp('2.1%'),
    color: '#fff',
    fontWeight: '400',
  },
  grayWeatherImg: {
    width: wp('4%'),
    height: hp('2%'),
    resizeMode: 'contain',
    marginRight: -wp('5%'),
  },
  bottomSpacer: {
    height: hp('27%'),
  },
});

export default memo(ForecastComponent);
