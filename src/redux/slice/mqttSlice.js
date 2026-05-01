import {createSlice} from '@reduxjs/toolkit';

const mqttSlice = createSlice({
  name: 'mqtt', // Naming the slice
  initialState: {}, // Initial state is an empty object
  reducers: {
    updateMqttSlice: (state, action) => {
      const {topic, message} = action.payload;
      state[topic] = message; // Store the latest JSON message for each topic
    },
  },
});

export const {updateMqttSlice} = mqttSlice.actions; // Export the action creator
export default mqttSlice.reducer; // Export the reducer
