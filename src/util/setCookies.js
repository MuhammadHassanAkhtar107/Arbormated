import AsyncStorage from '@react-native-async-storage/async-storage';

const setCookie = async (name, value, exdays) => {
  const d = new Date();
  d.setTime(d.getTime() + exdays * 24 * 60 * 60 * 1000);
  const expires = d.toUTCString();

  const cookie = {
    value,
    expires,
    path: '/',
  };

  try {
    await AsyncStorage.setItem(name, JSON.stringify(cookie));
  
  } catch (error) {
   
  }
};

export default setCookie;
