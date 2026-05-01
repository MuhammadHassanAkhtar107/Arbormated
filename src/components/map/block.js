import React from 'react';
import {Polygon} from 'react-native-maps';

const BlockComponent = props => {
  let {boundaryLines = [], onPress} = props;

  boundaryLines = boundaryLines.map(item => ({
    latitude: item.lat,
    longitude: item.lng,
  }));

  return (
    <Polygon
      onPress={onPress}
      coordinates={boundaryLines}
      strokeColor="green"
      fillColor="rgba(0, 128, 0, 0.2)"
      strokeWidth={1}
      tappable={true}
    />
  );
};

export default BlockComponent;
