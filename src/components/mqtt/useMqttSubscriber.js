import MQTT from '@taoqf/react-native-mqtt';

const mqttSubscriber = topic => {
  const brokerUrl = 'wss://mqtt.arbormated.com:8084/mqtt';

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

  let receivedData = null; // Variable to store received data

  // Connect to MQTT broker
  const mqttClient = MQTT.connect(brokerUrl, options);

  mqttClient.on('connect', () => {
    mqttClient.subscribe(topic, {qos: 1}, err => {
      if (err) {
        console.error(`Error subscribing to topic "${topic}":`, err);
      }
    });
  });

  mqttClient.on('message', (receivedTopic, message) => {
    if (receivedTopic === topic) {
      try {
        const payload = JSON.parse(message.toString()); // Parse the message to JSON
        receivedData = payload; // Store the parsed message
      } catch (error) {
        console.error('Failed to parse MQTT message:', error);
      }
    }
  });

  mqttClient.on('error', err => {
    console.error('MQTT Client Error:', err);
  });

  // Return cleanup function that also retrieves the latest data
  return () => {
    if (mqttClient) mqttClient.end();
    return receivedData; // Return the last received data
  };
};

export default mqttSubscriber;
