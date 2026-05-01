import {createSlice} from '@reduxjs/toolkit';

const selectedPumpSlice = createSlice({
  name: 'selectedPump',
  initialState: {
    pump: null,
  },
  reducers: {
    setSelectedPump: (state, action) => {
      state.pump = action.payload;
    },
    clearSelectedPump: state => {
      state.pump = null;
    },
  },
});

export const {setSelectedPump, clearSelectedPump} = selectedPumpSlice.actions;
export default selectedPumpSlice.reducer;
