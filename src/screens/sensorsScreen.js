import React from 'react';
import { useSelector } from 'react-redux';
import { StyleSheet, View, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import HeaderComponent from '../components/elements/headerComponent';
import SensorCard from '../components/SensorComponents/sensorCard';
import arroeIcon from '../../assets/leftarrowwhite.png';
import FooterComponent from '../components/elements/footerComponent';
const SensorsScreen = () => {
  const navigation = useNavigation();
  const selectedFarm = useSelector(state => state.selectedFarm.farm);
  const mqttData = useSelector(state => state.mqtt);

  const renderSensors = selectedFarm.Sensors.map(item => {
    const sensorData =
      mqttData[`gateway/${item.gatewayId}/sensor/${item.Id}/data`] || {};
    return (
      <View key={item.label}>
        <SensorCard sensor={item} mqttData={sensorData} />
      </View>
    );
  });

  return (
    <View style={styles.container}>
      <HeaderComponent
        arrowIcon={arroeIcon}
        title="Sensor"
        position={'relative'}
        onPressGoback={() => navigation.goBack()}
      />
      <ScrollView style={{ paddingHorizontal: 4 }}>{renderSensors}</ScrollView>
      <View style={styles.footerContainer}>
        <FooterComponent activeTab="sensorscreen" />
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
  },
  footerContainer: {
    position: 'absolute',
    flex: 1,
    bottom: 0,
    left: 0,
    right: 0,
  },
});

export default SensorsScreen;
