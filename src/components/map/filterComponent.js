import React from 'react';
import {Marker} from 'react-native-maps';
import {Image} from 'react-native';

const FilterComponent = props => {
  const {boundaryLines} = props;
  return (
    <Marker
      coordinate={{
        latitude: boundaryLines[0].lat,
        longitude: boundaryLines[0].lng,
      }}>
      <Image
        style={{height: 30, width: 30, resizeMode: 'contain'}}
        source={require('../../../assets/waterfilter.png')}
      />
    </Marker>
  );
};

export default FilterComponent;
