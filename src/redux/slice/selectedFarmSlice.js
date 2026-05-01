import {createSlice} from '@reduxjs/toolkit';

const selectedFarmSlice = createSlice({
  name: 'selectedFarm',
  initialState: {
    farm: null,
  },
  reducers: {
    setSelectedFarm: (state, action) => {
      state.farm = action.payload;
    },
    clearSelectedFarm: state => {
      state.farm = null;
    },
  },
});

export const {setSelectedFarm, clearSelectedFarm} = selectedFarmSlice.actions;
export default selectedFarmSlice.reducer;
