import AsyncStorage from '@react-native-async-storage/async-storage';

class AsyncStorageUtility {
  static async setItem(key, value) {
    try {
      if (!key || typeof key !== 'string') {
        throw new Error('Key must be a non-empty string');
      }
      if (value === undefined || value === null) {
        throw new Error('Value cannot be null or undefined');
      }

      const serializedValue = JSON.stringify(value);
      await AsyncStorage.setItem(key, serializedValue);
      console.log(`Data set for key: ${key}`);
    } catch (error) {
      console.error(`Error setting data for key ${key}:`, error);
      throw error;
    }
  }

  static async getItem(key) {
    try {
      if (!key || typeof key !== 'string') {
        throw new Error('Key must be a non-empty string');
      }

      const value = await AsyncStorage.getItem(key);
      if (value === null) {
        console.log(`No data found for key: ${key}`);
        return null;
      }

      return JSON.parse(value);
    } catch (error) {
      console.error(`Error retrieving data for key ${key}:`, error);
      throw error;
    }
  }
}

export default AsyncStorageUtility;
