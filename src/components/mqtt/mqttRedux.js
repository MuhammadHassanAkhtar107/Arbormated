import MQTT from '@taoqf/react-native-mqtt';

class MQTTManager {
  constructor() {
    this.mqttClient = null;
    this.brokerUrl = 'ws://arbormated.com';
    this.options = {
      clientId: `reactnative_${Math.random().toString(16).substr(2, 8)}`,
      port: 8083,
      path: '/mqtt',
      protocol: 'ws',
      clean: true,
      keepalive: 60,
      connectTimeout: 30 * 1000,
      reconnect: true,
      reconnectPeriod: 4000,
      username: '12345',
      password: '12345',
      protocolVersion: 5,
      rejectUnauthorized: false,
    };
  }

  // Initialize MQTT Client
  initializeClient(onMessageCallback) {
    if (!this.mqttClient) {
      this.mqttClient = MQTT.connect(this.brokerUrl, this.options);

      this.mqttClient.on('connect', () => {
        console.log('Connected to MQTT broker');
      });

      this.mqttClient.on('message', (topic, message) => {
        try {
          const payload = JSON.parse(message.toString());
          // Pass the message to the provided callback
          if (onMessageCallback) {
            onMessageCallback(topic, payload);
          }
        } catch (error) {
          console.error('Failed to parse MQTT message:', error);
        }
      });

      this.mqttClient.on('error', err => {
        console.error('MQTT Client Error:', err);
      });
    }
  }

  // Subscribe to a topic dynamically
  subscribeTopic(topic) {
    if (this.mqttClient) {
      this.mqttClient.subscribe(topic, {qos: 1}, err => {
        if (err) {
          console.error(`Error subscribing to topic "${topic}":`, err);
        } else {
          // console.log(`Subscribed to topic: ${topic}`);
        }
      });
    }
  }

  // Unsubscribe from a topic
  unsubscribeTopic(topic) {
    if (this.mqttClient) {
      this.mqttClient.unsubscribe(topic, err => {
        if (err) {
          console.error(`Error unsubscribing from topic "${topic}":`, err);
        } else {
          console.log(`Unsubscribed from topic: ${topic}`);
        }
      });
    }
  }
}

const mqttManager = new MQTTManager();
export default mqttManager;
