import {createSlice} from '@reduxjs/toolkit';

const selectedBlockSlice = createSlice({
  name: 'selectedBlock',
  initialState: {
    block: null,
  },
  reducers: {
    setSelectedBlock: (state, action) => {
      state.block = action.payload;
    },
    clearSelectedBlock: state => {
      state.block = null;
    },
  },
});

export const {setSelectedBlock, clearSelectedBlock} =
  selectedBlockSlice.actions;
export default selectedBlockSlice.reducer;
