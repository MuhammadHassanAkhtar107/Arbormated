import AsyncStorage from '@react-native-async-storage/async-storage';
const getCookie = async name => {
  try {
    const cookieString = await AsyncStorage.getItem(name);
    if (cookieString !== null) {
      return JSON.parse(cookieString);
    }
    return null;
  } catch (error) {
    console.error('Error getting cookie:', error);
    return null;
  }
};

export default getCookie;
