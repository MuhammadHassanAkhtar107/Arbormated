import React, {useState, useEffect} from 'react';
import moment from 'moment';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useSelector} from 'react-redux';
const SensorCard = ({key, sensor, mqttData}) => {
  const selectedFarm = useSelector(state => state.selectedFarm.farm);
  const [isOpen, setIsOpen] = useState(false);
  const [timeAgo, setTimeAgo] = useState('N/A');
  const extractSubstring = input => {
    let str = input.toString();
    return str.substring(0, 8);
  };
  const saveSensorData = async sensorId => {
    try {
      const prefixedId = `sensor_${sensorId}`;
      const existingData = await AsyncStorage.getItem(prefixedId);
      if (existingData) {
        const updatedData = {
          ...JSON.parse(existingData),
          updatedAt: new Date().toISOString(),
        };
        await AsyncStorage.setItem(prefixedId, JSON.stringify(updatedData));
      } else {
        const newData = {
          sensorId: sensorId,
          createdAt: new Date().toISOString(),
        };
        await AsyncStorage.setItem(prefixedId, JSON.stringify(newData));
      }
    } catch (error) {}
  };
  if (mqttData.acknowledgement) {
    saveSensorData(sensor.Id);
  }

  const getSensorTimeAgo = async sensorId => {
    try {
      const prefixedId = `sensor_${sensorId}`;
      const storedData = await AsyncStorage.getItem(prefixedId);
      if (storedData) {
        const parsedData = JSON.parse(storedData);
        const storedDate = parsedData.updatedAt || parsedData.createdAt;
        if (storedDate) {
          const currentDate = moment();
          const previousDate = moment(storedDate);
          const duration = moment.duration(currentDate.diff(previousDate));

          if (duration.asSeconds() < 60) {
            return `${Math.floor(duration.asSeconds())} seconds ago`;
          } else if (duration.asMinutes() < 60) {
            return `${Math.floor(duration.asMinutes())} minutes ago`;
          } else if (duration.asHours() < 24) {
            return `${Math.floor(duration.asHours())} hours ago`;
          } else if (duration.asDays() < 7) {
            return `${Math.floor(duration.asDays())} days ago`;
          } else if (duration.asWeeks() < 4) {
            return `${Math.floor(duration.asWeeks())} weeks ago`;
          } else if (duration.asMonths() < 12) {
            return `${Math.floor(duration.asMonths())} months ago`;
          } else {
            return `${Math.floor(duration.asYears())} years ago`;
          }
        }
      }

      return 'N/A';
    } catch (error) {
      console.error('Error retrieving sensor data:', error);
      return 'Error occurred';
    }
  };
  useEffect(() => {
    const interval = setInterval(() => {
      getSensorTimeAgo(sensor.Id).then(result => {
        setTimeAgo(result);
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [sensor.Id]);

  const lat = extractSubstring(sensor.boundaryLines[0].lat);
  const lng = extractSubstring(sensor.boundaryLines[0].lng);
  const makePorts = [];
  if (mqttData?.data) {
    sensor.SensorPorts.forEach(item => {
      const mydata = mqttData.data.filter(k => item.port == k.portId);
      const newData = {
        ...item,
        ...mydata[0],
      };
      makePorts.push(newData);
    });
  }

  const renderPorts = makePorts.map(e => {
    return (
      <View key={e.Id} style={styles.rowContainer}>
        <Text style={styles.droopdownleftText}>{e.name}</Text>
        <Text style={styles.droopdownrightText}>{e?.value}</Text>
      </View>
    );
  });
  const getBlockById = selectedFarm.Blocks.filter(
    block => block.Id == sensor.blockId,
  );

  return (
    <View key={key} style={{paddingVertical: 4}}>
      <TouchableOpacity
        style={styles.rowContainer}
        onPress={() => setIsOpen(!isOpen)}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <View
            style={[
              styles.GreendotsStyle,
              {
                backgroundColor: mqttData?.acknowledgement
                  ? 'rgba(45, 181, 106, 1)'
                  : 'rgba(255, 214, 10, 1)',
              },
            ]}
          />
          <Text style={styles.DropdownTextStyle}>{sensor.label}</Text>
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <Text style={styles.DropdownTextStyle}>{timeAgo}</Text>
          <Image
            source={require('../../../assets/keyboard_arrow_down.png')}
            style={[
              styles.imageGreater,
              {
                transform: [{rotate: isOpen ? '180deg' : '0deg'}],
              },
            ]}
          />
        </View>
      </TouchableOpacity>

      <View style={styles.ViewLineStyle} />
      {isOpen && (
        <View style={styles.dropdowninnerstyle}>
          <View style={styles.rowContainer}>
            <Text style={styles.droopdownleftText}>Location</Text>
            <Text style={styles.droopdownrightText}>
              {getBlockById[0].label}, {getBlockById[0].variety}
            </Text>
          </View>
          <View style={styles.rowContainer}>
            <Text style={styles.droopdownleftText}>Coordinate</Text>
            <Text style={styles.droopdownrightText}>
              {lat}° N, {lng}° E
            </Text>
          </View>
          {renderPorts}
        </View>
      )}
    </View>
  );
};
export default SensorCard;
const styles = StyleSheet.create({
  imageGreater: {
    width: wp('6%'),
    height: hp('3%'),
    resizeMode: 'contain',
    marginTop: 6,
  },
  ViewLineStyle: {
    width: wp('90%'),
    height: hp('0.2%'),
    backgroundColor: '#545458A6',
    marginVertical: hp('0.7%'),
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
