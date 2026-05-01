import {AppRegistry} from 'react-native';
import App from './App';
import {useEffect} from 'react';
import mqttManager from './src/components/mqtt/mqttRedux';
import {name as appName} from './app.json';
import {Provider, useDispatch} from 'react-redux';
import {updateMqttSlice} from './src/redux/slice/mqttSlice';
import store from './src/redux/store';
const RNRedux = () => {
  const MqttInitializer = () => {
    const dispatch = useDispatch();

    useEffect(() => {
      mqttManager.initializeClient((topic, message) => {
        dispatch(updateMqttSlice({topic, message}));
      });
      mqttManager.subscribeTopic('gateway/2/sensor/1/data');
      return () => {};
    }, [dispatch]);

    return null;
  };
  return (
    <Provider store={store}>
      <MqttInitializer />
      <App />
    </Provider>
  );
};

AppRegistry.registerComponent(appName, () => RNRedux);
