import { all, fork, put } from 'redux-saga/effects';

// import { orderSaga } from '../redux/order/order.saga';
import { trackingSaga } from '../redux/tracking/tracking.saga';
// import { chatSaga } from '../redux/chat/chat.saga';
import { authSaga } from '../redux/auth/auth.saga';
import { rideSaga } from '../redux/ride/ride.saga';
import { iotSaga } from '../redux/iot/iot.saga';
// import { mqttSaga } from '../mqtt/mqttSaga';
export default function* rootSaga() {
  yield all([
    // fork(mqttSaga), // 🔌 MQTT lifecycle
    // fork(mqttMessageSaga),
    // fork(orderSaga), // 📦 order events
    fork(trackingSaga), // 🚗 driver tracking
    // fork(chatSaga), // 💬 chat
    fork(authSaga),
    fork(rideSaga),
    fork(iotSaga),
  ]);

  yield put({ type: 'AUTH/HYDRATE_REQUEST' });
}
