import { createSlice } from '@reduxjs/toolkit';

const selectedFarmWeatherSlice = createSlice({
  name: 'selectedFarmWeather',
  initialState: {
    weather: null,
  },
  reducers: {
    setSelectedFarmWeather: (state, action) => {
      state.weather = action.payload;
    },
    clearSelectedFarmWeather: state => {
      state.weather = null;
    },
  },
});

export const { setSelectedFarmWeather, clearSelectedFarmWeather } =
  selectedFarmWeatherSlice.actions;
export default selectedFarmWeatherSlice.reducer;
