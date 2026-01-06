// src/store/iot/iot.saga.ts
import {
  call,
  put,
  take,
  takeLatest,
  fork,
  cancelled,
  select,
} from 'redux-saga/effects';
import { eventChannel, SagaIterator } from 'redux-saga';

import {
  connectRequested,
  mqttConnected,
  clearIotState,
  deviceRevoked,
} from './iot.slice';

import { fetchIotSession } from '../../services/iot.api';
import {
  createMqttClient,
  getMqttClient,
  stopMqttClient,
} from '../../mqtt/client';
import { systemPingTopic, systemStatusTopic } from '../../mqtt/topics';
import { routeMessage } from '../../services/mqttRouter';

/* -----------------------------------
   MQTT Event Channel (v3 style)
------------------------------------ */

function createMqttChannel(client: any) {
  return eventChannel(emit => {
    const onMessage = (topic: string, payload: Buffer) => {
      emit({
        topic,
        payload: payload.toString(),
      });
    };

    const onError = (err: any) => {
      emit({ type: 'ERROR', error: err });
    };

    client.on('message', onMessage);
    client.on('error', onError);

    return () => {
      client.off('message', onMessage);
      client.off('error', onError);
      client.end(true);
    };
  });
}

/* -----------------------------------
   Watch incoming MQTT messages
------------------------------------ */

function* watchMqttMessages(client: any): SagaIterator {
  const channel = yield call(createMqttChannel, client);

  try {
    while (true) {
      const event = yield take(channel);

      if (event.type === 'ERROR') {
        console.log('❌ MQTT error', event.error);
        break;
      }

      const action = routeMessage(event.topic, event.payload);
      if (action) yield put(action);
    }
  } finally {
    channel.close();
  }
}

/* -----------------------------------
   Connect IoT Saga
------------------------------------ */

function* connectIotSaga(
  action: ReturnType<typeof connectRequested>,
): SagaIterator {
  let client: any;

  try {
    const { jwtToken } = action.payload;
    const userId = yield select((s: any) => s.auth.userId);

    /* 1️⃣ Fetch IoT session */
    const session = yield call(fetchIotSession, jwtToken);

    /* 2️⃣ Create MQTT client */
    client = createMqttClient({
      endpoint: session.endpoint,
      region: session.region,
      clientId: session.clientId,
      accessKeyId: session.credentials.accessKeyId,
      secretAccessKey: session.credentials.secretAccessKey,
      sessionToken: session.credentials.sessionToken,
    });

    /* 3️⃣ Wait for connect */
    yield take(
      eventChannel(emit => {
        client.on('connect', () => emit(true));
        return () => {};
      }),
    );

    console.log('✅ MQTT connected');
    yield put(mqttConnected());

    /* 4️⃣ Subscribe (same as your mobile code) */
    console.log(systemPingTopic(userId));
    client.subscribe(systemPingTopic(userId), { qos: 1 }, () => {
      console.log('✅ Subscribed to ping');
    });

    client.subscribe(`user/${userId}/ride/+/status`, { qos: 1 }, () => {
      console.log('✅ Subscribed to ride status');
    });

    /* 5️⃣ Publish status */
    client.publish(
      systemStatusTopic(userId),
      JSON.stringify({ status: 'ONLINE' }),
    );

    /* 6️⃣ Start listener */
    yield fork(watchMqttMessages, client);
  } finally {
    if (yield cancelled()) {
      stopMqttClient();
    }
  }
}

/* -----------------------------------
   Revoke / Logout
------------------------------------ */

function* revokeSaga(): SagaIterator {
  stopMqttClient();
  yield put(clearIotState());
  yield put({ type: 'auth/logout' });
}

function* logoutIotSaga() {
  try {
    const client = getMqttClient();
    if (client) {
      console.log('🔌 Disconnecting MQTT on logout');
      client.end(true);
    }
  } catch (e) {
    console.log('MQTT disconnect error', e);
  }
}
/* -----------------------------------
   Root Saga
------------------------------------ */

export function* iotSaga(): SagaIterator {
  yield takeLatest(connectRequested.type, connectIotSaga);
  yield takeLatest(deviceRevoked.type, revokeSaga);
  yield takeLatest('LOGOUT', logoutIotSaga);
}

// import {
//   call,
//   put,
//   takeLatest,
//   fork,
//   take,
//   cancelled,
//   select,
// } from 'redux-saga/effects';
// import { eventChannel, SagaIterator } from 'redux-saga';

// import {
//   connectRequested,
//   sessionLoaded,
//   mqttConnected,
//   clearIotState,
//   deviceRevoked,
// } from './iot.slice';

// import { fetchIotSession } from '../../services/iot.api';
// import { connectMqtt } from '../../mqtt/client';
// import { routeMessage } from '../../services/mqttRouter';

// /* --------------------------------------------------
//    MQTT5 Event Channel
// --------------------------------------------------- */

// function mqttChannel(client: any) {
//   return eventChannel(emit => {
//     const onMessage = (event: any) => {
//       emit({
//         topic: event.message.topicName,
//         payload: event.message.payload?.toString(),
//       });
//     };

//     const onDisconnect = () => emit({ type: 'DISCONNECTED' });

//     client.on('messageReceived', onMessage);
//     client.on('disconnection', onDisconnect);

//     return () => {
//       client.off('messageReceived', onMessage);
//       client.off('disconnection', onDisconnect);
//       client.stop();
//     };
//   });
// }

// /* --------------------------------------------------
//    Watch MQTT messages
// --------------------------------------------------- */

// function* watchMqtt(client: any): SagaIterator {
//   const channel = yield call(mqttChannel, client);

//   try {
//     while (true) {
//       const event = yield take(channel);

//       if (event.type === 'DISCONNECTED') {
//         break;
//       }

//       const action = routeMessage(event.topic, event.payload);
//       if (action) yield put(action);
//     }
//   } finally {
//     channel.close();
//   }
// }

// /* --------------------------------------------------
//    Connect IoT (MQTT5)
// --------------------------------------------------- */

// function* connectIotSaga(
//   action: ReturnType<typeof connectRequested>,
// ): SagaIterator {
//   let client: any;

//   try {
//     const { jwtToken, deviceId } = action.payload;

//     const userId = yield select((state: any) => state.auth.userId);
//     /* 1️⃣ Fetch metadata ONLY */
//     const session = yield call(fetchIotSession, jwtToken);
//     console.log(session);
//     yield put(sessionLoaded(session));

//     /* 2️⃣ Create MQTT5 client (SigV4 handled internally) */
//     console.log('MQTT URL RAW:', session.mqttUrl);
//     console.log('MQTT URL LENGTH:', session.mqttUrl.length);
//     console.log('MQTT URL HAS SPACE:', session.mqttUrl.includes(' '));
//     console.log('MQTT URL HAS NEWLINE:', session.mqttUrl.includes('\n'));
//     console.log('MQTT URL HAS TAB:', session.mqttUrl.includes('\t'));
//     console.log('Now:', new Date().toISOString());
//     console.log('ExpiresAt:', session.expiresAt);

//     client = connectMqtt({
//       mqttUrl: session.mqttUrl,
//       clientId: session.clientId,
//       endpoint: session.endpoint,
//       region: session.region,
//       accessKeyId: session.credentials.accessKeyId,
//       secretAccessKey: session.credentials.secretAccessKey,
//       sessionToken: session.credentials.sessionToken,
//       userId,
//     });

//     console.log('MQTT client created');

//     // client.on('connect', () => {
//     //   console.log('CONNECTED ✅');
//     // });

//     // client.on('reconnect', () => {
//     //   console.log('RECONNECTING 🔁');
//     // });

//     // client.on('close', () => {
//     //   console.log('CLOSED ❌');
//     // });

//     // client.on('offline', () => {
//     //   console.log('OFFLINE ⚠️');
//     // });

//     // client.on('end', () => {
//     //   console.log('ENDED 🛑');
//     // });

//     // client.on('error', err => {
//     //   console.log('ERROR ❌', err?.message || err);
//     // });
//     /* 3️⃣ Wait for connection */
//     // yield take(
//     //   eventChannel(emit => {
//     //     client.on('connectionSuccess', () => emit(true));
//     //     return () => {};
//     //   }),
//     // );

//     // yield put(mqttConnected());

//     /* 4️⃣ Subscribe */
//     // client.subscribe({
//     //   subscriptions: [
//     //     {
//     //       topicFilter: `users/${session.userId}/events`,
//     //       qos: 1,
//     //     },
//     //   ],
//     // });

//     /* 5️⃣ Start message watcher */
//     // yield fork(watchMqtt, client);
//   } finally {
//     if (yield cancelled()) {
//       client?.stop();
//     }
//   }
// }

// /* --------------------------------------------------
//    Revoke / Logout
// --------------------------------------------------- */

// function* revokeSaga(): SagaIterator {
//   yield put(clearIotState());
//   yield put({ type: 'auth/logout' });
// }

// /* --------------------------------------------------
//    Root IoT Saga
// --------------------------------------------------- */

// export function* iotSaga(): SagaIterator {
//   yield takeLatest(connectRequested.type, connectIotSaga);
//   yield takeLatest(deviceRevoked.type, revokeSaga);
// }

// // import {
// //   call,
// //   put,
// //   takeLatest,
// //   fork,
// //   delay,
// //   select,
// //   take,
// // } from 'redux-saga/effects';
// // import { eventChannel, SagaIterator } from 'redux-saga';

// // import {
// //   connectRequested,
// //   sessionLoaded,
// //   credentialsLoaded,
// //   mqttConnected,
// //   clearIotState,
// //   deviceRevoked,
// // } from './iot.slice';

// // import { fetchIotSession } from '../../services/iot.api';
// // import { fetchIotCredentials } from '../../services/iotCredentials';
// // import { createMqttClient } from '../../mqtt/client';
// // import { routeMessage } from '../../services/mqttRouter';

// // /* --------------------------------------------------
// //    MQTT Event Channel
// // --------------------------------------------------- */

// // function mqttChannel(client: any) {
// //   return eventChannel(emit => {
// //     const onMessage = (topic: string, message: Buffer) => {
// //       emit({ topic, payload: message.toString() });
// //     };

// //     const onError = (err: any) => {
// //       console.warn('[MQTT] error', err);
// //     };

// //     client.on('message', onMessage);
// //     client.on('error', onError);

// //     return () => {
// //       client.off('message', onMessage);
// //       client.off('error', onError);
// //       client.end(true);
// //     };
// //   });
// // }

// // /* --------------------------------------------------
// //    Watch incoming MQTT messages
// // --------------------------------------------------- */

// // function* watchMqtt(client: any): SagaIterator {
// //   const channel = yield call(mqttChannel, client);

// //   try {
// //     while (true) {
// //       const { topic, payload } = yield take(channel);
// //       const action = routeMessage(topic, payload);
// //       if (action) yield put(action);
// //     }
// //   } finally {
// //     channel.close();
// //   }
// // }

// // /* --------------------------------------------------
// //    Refresh credentials + reconnect MQTT
// // --------------------------------------------------- */

// // function* refreshAndReconnectLoop(
// //   session: any,
// //   clientRef: { current: any },
// // ): SagaIterator {
// //   while (true) {
// //     const { credentials } = yield select((s: any) => s.iot);
// //     if (!credentials) return;

// //     const refreshAt =
// //       new Date(credentials.expiration).getTime() - Date.now() - 5 * 60 * 1000;

// //     yield delay(Math.max(refreshAt, 1000));

// //     const newCreds = yield call(fetchIotCredentials, {
// //       credentialEndpoint: session.credentialEndpoint,
// //       roleAlias: session.roleAlias,
// //     });

// //     yield put(credentialsLoaded(newCreds));

// //     if (clientRef.current) {
// //       clientRef.current.end(true);
// //     }

// //     const newClient = createMqttClient({
// //       creds: newCreds,
// //       endpoint: session.iotEndpoint,
// //       region: session.region,
// //       clientId: session.clientId,
// //     });

// //     clientRef.current = newClient;
// //     newClient.subscribe(`users/${session.userId}/events`);
// //   }
// // }

// // /* --------------------------------------------------
// //    Connect IoT
// // --------------------------------------------------- */

// // function* connectIotSaga(
// //   action: ReturnType<typeof connectRequested>,
// // ): SagaIterator {
// //   const { jwtToken, deviceId } = action.payload;

// //   /* 1️⃣ Fetch session metadata */
// //   const session = yield call(fetchIotSession, jwtToken, deviceId);
// //   console.log('Session ======>', session);
// //   yield put(sessionLoaded(session));

// //   /* 2️⃣ Fetch initial credentials */
// //   const credentials = yield call(fetchIotCredentials, {
// //     credentialEndpoint: session.credentialEndpoint,
// //     roleAlias: session.roleAlias,
// //   });
// //   yield put(credentialsLoaded(credentials));

// //   /* 3️⃣ Create MQTT client */
// //   const client = createMqttClient({
// //     creds: credentials,
// //     endpoint: session.iotEndpoint,
// //     region: session.region,
// //     clientId: session.clientId,
// //   });

// //   const clientRef = { current: client };

// //   /* 4️⃣ Wait for MQTT connect */
// //   yield take(
// //     eventChannel(emit => {
// //       client.on('connect', () => emit(true));
// //       return () => {};
// //     }),
// //   );

// //   yield put(mqttConnected());

// //   /* 5️⃣ Subscribe */
// //   client.subscribe(`users/${session.userId}/events`);

// //   /* 6️⃣ Start watchers */
// //   yield fork(watchMqtt, client);
// //   yield fork(refreshAndReconnectLoop, session, clientRef);
// // }

// // /* --------------------------------------------------
// //    Revoke / Logout
// // --------------------------------------------------- */

// // function* revokeSaga(): SagaIterator {
// //   yield put(clearIotState());
// //   yield put({ type: 'auth/logout' });
// // }

// // /* --------------------------------------------------
// //    Root IoT Saga
// // --------------------------------------------------- */

// // export function* iotSaga(): SagaIterator {
// //   yield takeLatest(connectRequested.type, connectIotSaga);
// //   yield takeLatest(deviceRevoked.type, revokeSaga);
// // }
