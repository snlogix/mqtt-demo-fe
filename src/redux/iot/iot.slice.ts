import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IotState, AwsCredentials, IotSession } from './iot.types';

const initialState: IotState = {
  session: null,
  credentials: null,
  connected: false,
  error: null,
};

const iotSlice = createSlice({
  name: 'iot',
  initialState,
  reducers: {
    connectRequested(
      _,
      _action: PayloadAction<{ jwtToken: string; deviceId?: string }>,
    ) {},

    sessionLoaded(state, action: PayloadAction<IotSession>) {
      state.session = action.payload;
    },

    credentialsLoaded(state, action: PayloadAction<AwsCredentials>) {
      state.credentials = action.payload;
    },

    mqttConnected(state) {
      state.connected = true;
    },

    mqttDisconnected(state) {
      state.connected = false;
    },

    deviceRevoked() {},

    clearIotState() {
      return initialState;
    },

    iotFailed(state, action: PayloadAction<string>) {
      state.error = action.payload;
    },
  },
});

export const {
  connectRequested,
  sessionLoaded,
  credentialsLoaded,
  mqttConnected,
  mqttDisconnected,
  deviceRevoked,
  clearIotState,
  iotFailed,
} = iotSlice.actions;

export default iotSlice.reducer;
