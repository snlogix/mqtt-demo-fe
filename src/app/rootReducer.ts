import { combineReducers } from '@reduxjs/toolkit';

// import orderReducer from '../redux/order/order.reducer';
import trackingReducer from '../redux/tracking/tracking.reducer';
import authReducer from '../redux/auth/auth.reducer';
import rideReducer from '../redux/ride/ride.reducer';
import iotReducer from '../redux/iot/iot.slice';
// import chatReducer from '../redux/chat/chat.reducer';

const rootReducer = combineReducers({
  // mqtt: mqttReducer, // connection + offline queue
  // order: orderReducer, // order lifecycle
  tracking: trackingReducer, // driver location
  //   chat: chatReducer,         // chat messages
  auth: authReducer,
  ride: rideReducer,
  iot: iotReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

export default rootReducer;
