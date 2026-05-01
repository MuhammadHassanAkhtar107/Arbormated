import  {useState, useEffect} from 'react';
import MQTT from '@taoqf/react-native-mqtt';

const MqttSubscriber = ({topic, onMessage}) => {
  const [client, setClient] = useState(null);

  useEffect(() => {
    const brokerUrl = 'ws://144.126.156.132:8083/mqtt';
    const options = {
      clientId: `reactnative_${Math.random().toString(16).substr(2, 8)}`,
      clean: true,
      keepalive: 60,
      connectTimeout: 30 * 1000,
      reconnect: true,
      reconnectPeriod: 4000,
      username: 'admin',
      password: 'public12345',
      protocolVersion: 5,
    };
    const mqttClient = MQTT.connect(brokerUrl, options);

    mqttClient.on('connect', () => {
  
      mqttClient.subscribe(topic, {qos: 1}, err => {
        if (!err){}
      });
    });

    mqttClient.on('message', (receivedTopic, message) => {
      if (receivedTopic === topic) {
        const payload = message.toString();
       
        if (onMessage) onMessage(payload);
      }
    });

    mqttClient.on('error', err => {
     
    });

    setClient(mqttClient);

    return () => {
      if (mqttClient) mqttClient.end();
    };
  }, [topic]);

  return null;
};

export default MqttSubscriber;
