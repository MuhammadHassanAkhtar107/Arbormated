import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  farmsData: [],
};

const farmsDataSlice = createSlice({
  name: 'farmsData',
  initialState,
  reducers: {
    setFarmsData: (state, action) => {
      state.farmsData = action.payload;
    },
  },
});

export const {setFarmsData} = farmsDataSlice.actions;

export default farmsDataSlice.reducer;
