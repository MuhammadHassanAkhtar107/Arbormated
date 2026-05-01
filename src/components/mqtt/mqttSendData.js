import MQTT from '@taoqf/react-native-mqtt';

const sendDataToBroker = (data, topic) => {
  const brokerUrl = 'ws://arbormated.com';
  const options = {
    clientId: `reactnativeWS_${Math.random().toString(16).substr(2, 8)}`,
    clean: true,
    path: '/mqtt',
    port: 8083,
    protocol: 'ws',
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
    if (data && topic) {
      const payload = JSON.stringify(data); // Ensures the data is sent as a JSON string
      console.log('data');

      mqttClient.publish(topic, payload, {qos: 1, retain: true}, err => {
        if (!err) {
          // console.log(`Data "${payload}" sent to topic "${topic}"`);
        } else {
          console.error('Error sending data:', err);
        }
      });
    }
  });

  mqttClient.on('error', err => {
    console.error('MQTT Client Error:', err);
  });

  // Clean up client after publishing
  mqttClient.on('close', () => {
    mqttClient.end();
  });
};

export default sendDataToBroker;
