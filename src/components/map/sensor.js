import React from 'react';
import {Marker} from 'react-native-maps';
import {Image} from 'react-native';

const SensorComponent = props => {
  const {boundaryLines} = props;
  return (
    <Marker
      coordinate={{
        latitude: boundaryLines[0].lat,
        longitude: boundaryLines[0].lng,
      }}>
      <Image
        style={{height: 30, width: 30, resizeMode: 'contain'}}
        source={require('../../../assets/sensor.png')}
      />
    </Marker>
  );
};

export default SensorComponent;
