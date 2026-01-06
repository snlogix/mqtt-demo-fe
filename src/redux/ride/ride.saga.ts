// src/store/ride/ride.saga.ts
import { call, put, take, takeEvery, fork, select } from 'redux-saga/effects';
import { eventChannel, SagaIterator } from 'redux-saga';

import * as types from './ride.types';
import {
  bookRide,
  getRideHistory,
  getRideDetails,
} from '../../services/ride.service';

import { getMqttClient } from '../../mqtt/client';
import { rideEventsTopic, rideStatusTopic } from '../../mqtt/topics';

/* ----------------------------------
   SUBSCRIBE RIDE TOPICS
----------------------------------- */

function* subscribeRideTopics(rideId: string): SagaIterator {
  console.log('🧩 subscribeRideTopics called with rideId:', rideId);

  const userId = yield select((s: any) => s.auth.userId);
  console.log('👤 userId:', userId);

  const client = getMqttClient();
  console.log('📡 MQTT client exists:', !!client);

  if (!client) {
    console.warn('⚠️ MQTT client not available');
    return;
  }

  client.subscribe(rideStatusTopic(userId, rideId), { qos: 1 }, () =>
    console.log('✅ Subscribed:', rideStatusTopic(userId, rideId)),
  );

  client.subscribe(rideEventsTopic(userId, rideId), { qos: 1 }, () =>
    console.log('✅ Subscribed:', rideEventsTopic(userId, rideId)),
  );
}

/* ----------------------------------
   BOOK RIDE
----------------------------------- */

function* bookRideSaga(): SagaIterator {
  console.log('🚕 BOOK_RIDE_REQUEST received');

  try {
    const token = yield select((s: any) => s.auth.token);
    console.log('🔐 Token present:', !!token);

    console.log('🌐 Calling bookRide API...');
    const response = yield call(bookRide, token);

    console.log('📦 bookRide response:', response);

    yield put({
      type: types.BOOK_RIDE_SUCCESS,
      payload: response,
    });

    // Subscribe ride topics immediately
    // if (response?.id) {
    //   yield call(subscribeRideTopics, response._id);
    // }
  } catch (e) {
    console.error('❌ bookRideSaga error:', e);

    yield put({
      type: types.BOOK_RIDE_FAILURE,
      payload: 'Unable to book ride',
    });
  }
}

/* ----------------------------------
   GET RIDE HISTORY
----------------------------------- */

function* getRideHistorySaga(): SagaIterator {
  console.log('📤 GET_RIDE_HISTORY_REQUEST received');

  try {
    const token = yield select((s: any) => s.auth.token);
    console.log('🔐 Token present:', !!token);

    console.log('🌐 Calling getRideHistory API...');
    const response = yield call(getRideHistory, token);

    console.log('📦 Ride history response:', response);

    yield put({
      type: types.GET_RIDE_HISTORY_SUCCESS,
      payload: response,
    });
  } catch (e) {
    console.error('❌ getRideHistorySaga error:', e);

    yield put({
      type: types.GET_RIDE_HISTORY_FAILURE,
      payload: 'Unable to fetch ride history',
    });
  }
}

/* ----------------------------------
   GET RIDE DETAILS
----------------------------------- */

function* getRideDetailsSaga(action: any): SagaIterator {
  console.log('📤 GET_RIDE_DETAILS_REQUEST:', action.payload);

  try {
    const token = yield select((s: any) => s.auth.token);
    console.log('🔐 Token present:', !!token);

    console.log('🌐 Calling getRideDetails API...');
    const response = yield call(getRideDetails, action.payload.rideId, token);

    console.log('📦 Ride details response:', response, response?._id);
    // if (response?._id) {
    //   yield call(subscribeRideTopics, response._id);
    // }
    yield put({
      type: types.GET_RIDE_DETAILS_SUCCESS,
      payload: response,
    });
  } catch (e) {
    console.error('❌ getRideDetailsSaga error:', e);

    yield put({
      type: types.GET_RIDE_DETAILS_FAILURE,
      payload: 'Unable to fetch ride details',
    });
  }
}

/* ----------------------------------
   MQTT EVENT CHANNEL
----------------------------------- */

function createRideEventChannel(client: any) {
  console.log('📡 Creating MQTT ride event channel');

  return eventChannel(emit => {
    const onMessage = (topic: string, payload: Buffer) => {
      console.log('📩 MQTT message received');
      console.log('   ↳ topic:', topic);
      console.log('   ↳ payload:', payload.toString());

      try {
        const data = JSON.parse(payload.toString());
        emit({ topic, ...data });
      } catch (e) {
        console.error('❌ Invalid MQTT payload:', e);
      }
    };

    client.on('message', onMessage);

    return () => {
      console.log('🧹 Closing MQTT ride event channel');
      client.off('message', onMessage);
    };
  });
}

/* ----------------------------------
   WATCH RIDE EVENTS
----------------------------------- */

function* watchRideEvents(): SagaIterator {
  console.log('👂 watchRideEvents saga started');

  const client = getMqttClient();
  console.log('📡 MQTT client exists:', !!client);

  if (!client) {
    console.warn('⚠️ No MQTT client, ride events disabled');
    return;
  }

  const channel = yield call(createRideEventChannel, client);

  while (true) {
    const event = yield take(channel);
    console.log('🔔 Ride event received:', event);

    if (event.event === 'RIDE_STATUS_CHANGED') {
      console.log('🔄 Dispatching RIDE_STATUS_EVENT');

      yield put({
        type: types.RIDE_STATUS_EVENT,
        payload: {
          rideId: event.rideId,
          status: event.status,
          showStatus: event.showStatus,
          meta: event.meta,
        },
      });

      if (['COMPLETED', 'CANCELLED'].includes(event.status)) {
        console.log('🧹 Ride ended, resetting current ride');
        yield put({ type: types.RESET_CURRENT_RIDE });
      }
    }
  }
}

/* ----------------------------------
   ROOT RIDE SAGA
----------------------------------- */

export function* rideSaga(): SagaIterator {
  console.log('🚗 rideSaga MOUNTED');

  yield fork(watchRideEvents);

  yield takeEvery(types.BOOK_RIDE_REQUEST, bookRideSaga);
  yield takeEvery(types.GET_RIDE_HISTORY_REQUEST, getRideHistorySaga);
  yield takeEvery(types.GET_RIDE_DETAILS_REQUEST, getRideDetailsSaga);
}
