import React from 'react';
import {Polyline} from 'react-native-maps';

const FarmComponent = props => {
  const {boundaryLines = []} = props;
  const connectFirstAndLast = coordinates => {
    if (coordinates.length >= 2) {
      const firstCoordinate = coordinates[0];
      const lastCoordinate = coordinates[coordinates.length - 1];
      if (
        firstCoordinate.latitude !== lastCoordinate.latitude ||
        firstCoordinate.longitude !== lastCoordinate.longitude
      ) {
        coordinates.push(firstCoordinate);
      }
    }
    return coordinates;
  };

  return (
    <Polyline
      coordinates={connectFirstAndLast(
        boundaryLines.map(line => ({
          latitude: line.lat,
          longitude: line.lng,
        })),
      )}
      strokeColor={'red'}
      strokeWidth={3}
      tappable={true}
    />
  );
};

export default FarmComponent;
