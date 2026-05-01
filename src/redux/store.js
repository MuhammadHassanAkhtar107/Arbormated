import { configureStore } from '@reduxjs/toolkit';
import userReducer from './slice/userSlice';
import mqttReducer from './slice/mqttSlice';
import farmsDataReducer from './slice/farmsDataSlice';
import selectedFarmReducer from './slice/selectedFarmSlice';
import selectedBlockReducer from './slice/selectedBlockSlice';
import selectedPumpReducer from './slice/selectedPumpSlice';
import selectedFarmWeatherReducer from './slice/selectedFarmWeatherSlice';
const store = configureStore({
  reducer: {
    user: userReducer,
    farmsData: farmsDataReducer,
    selectedFarm: selectedFarmReducer,
    selectedBlock: selectedBlockReducer,
    selectedPump: selectedPumpReducer,
    selectedFarmWeather: selectedFarmWeatherReducer,
    mqtt: mqttReducer,
  },
});

export default store;
