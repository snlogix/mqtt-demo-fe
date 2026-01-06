import { takeEvery, put } from 'redux-saga/effects';

function* handleLocation(action: any) {
  const { topic, data } = action.payload;

  if (topic.includes('/driver/location')) {
    yield put({
      type: 'DRIVER_LOCATION_UPDATE',
      payload: JSON.parse(data),
    });
  }
}

export function* trackingSaga() {
  yield takeEvery('MQTT_MESSAGE_RECEIVED', handleLocation);
}
