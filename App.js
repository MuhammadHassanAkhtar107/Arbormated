import React, { useEffect } from 'react';
import { View, StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import AppRoutes from './src/routes/appRoutes';
import Orientation from 'react-native-orientation-locker';
import { Provider } from 'react-redux';
import store from './src/redux/store';

const App = () => {
  useEffect(() => {
    Orientation.lockToPortrait();
    return () => {
      Orientation.unlockAllOrientations();
    };
  }, []);

  // const setNavigationBar = () => {
  //   NavigationBar.setNavigationColor('#17181C', true);
  // };

  // useEffect(() => {
  //   setNavigationBar();
  // }, []);

  return (
    <Provider store={store}>
      <View style={{ flex: 1 }}>
        <StatusBar
          backgroundColor="transparent"
          translucent={true}
          hidden={false}
          barStyle="light-content"
        />
        <NavigationContainer>
          <AppRoutes />
        </NavigationContainer>
      </View>
    </Provider>
  );
};

export default App;
