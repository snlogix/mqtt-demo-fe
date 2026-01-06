import { call, put, takeEvery, takeLatest } from 'redux-saga/effects';
import {
  clearAuthStorage,
  loadAuthFromStorage,
  saveAuthToStorage,
} from '../../utils/authStorage';
import { SagaIterator } from 'redux-saga';
import { login, register } from '../../services/api';
import { connectRequested } from '../iot/iot.slice';

function* persistAuthSaga(action: any) {
  const { userId, token } = action.payload;
  yield call(saveAuthToStorage, { userId, token });
}

/* -------- Load on app start -------- */
function* hydrateAuthSaga(): SagaIterator {
  try {
    const auth = yield call(loadAuthFromStorage);

    if (auth?.token) {
      yield put({
        type: 'AUTH_HYDRATE_SUCCESS',
        payload: auth,
      });
    } else {
      yield put({ type: 'AUTH_HYDRATE_COMPLETE' });
    }
  } catch {
    yield put({ type: 'AUTH_HYDRATE_COMPLETE' });
  }
}

/* -------- Clear on logout -------- */
function* clearAuthSaga() {
  yield call(clearAuthStorage);
}

function* loginSaga(action: any): SagaIterator {
  try {
    console.log(action);
    const response = yield call(login, action.payload);
    yield put({
      type: 'LOGIN_SUCCESS',
      payload: {
        userId: response.userId,
        token: response.token,
      },
    });
    yield put(
      connectRequested({
        jwtToken: response.token,
      }),
    );
  } catch (e) {
    console.log(e);
    yield put({
      type: 'LOGIN_FAILURE',
      payload: 'Invalid credentials',
    });
  }
}

function* registerSaga(action: any): SagaIterator {
  try {
    const response = yield call(register, action.payload);

    console.log('registerSaga res', response);
    // auto-login
    yield put({
      type: 'LOGIN_SUCCESS',
      payload: {
        userId: response.userId,
        token: response.token,
      },
    });
    yield put(
      connectRequested({
        jwtToken: response.token,
      }),
    );
  } catch (e) {
    yield put({
      type: 'REGISTER_FAILURE',
      payload: 'Registration failed',
    });
  }
}

export function* authSaga() {
  yield takeLatest('LOGIN_SUCCESS', persistAuthSaga);
  yield takeLatest('LOGOUT', clearAuthSaga);
  yield takeLatest('AUTH/HYDRATE_REQUEST', hydrateAuthSaga);
  yield takeEvery('LOGIN_REQUEST', loginSaga);
  yield takeEvery('REGISTER_REQUEST', registerSaga);
}

// import { takeEvery, put, call } from 'redux-saga/effects';
// import { login, register } from '../../services/api';
// import { SagaIterator } from 'redux-saga';

// function* loginSaga(action: any): SagaIterator {
//   try {
//     console.log(action);
//     const response = yield call(login, action.payload);

//     yield put({
//       type: 'LOGIN_SUCCESS',
//       payload: {
//         userId: response.userId,
//         token: response.token,
//       },
//     });
//   } catch (e) {
//     console.log(e);
//     yield put({
//       type: 'LOGIN_FAILURE',
//       payload: 'Invalid credentials',
//     });
//   }
// }

// function* registerSaga(action: any): SagaIterator {
//   try {
//     const response = yield call(register, action.payload);

//     // auto-login
//     yield put({
//       type: 'LOGIN_SUCCESS',
//       payload: {
//         userId: response.userId,
//         token: response.token,
//       },
//     });
//   } catch (e) {
//     yield put({
//       type: 'REGISTER_FAILURE',
//       payload: 'Registration failed',
//     });
//   }
// }

// export function* authSaga() {
//   yield takeEvery('LOGIN_REQUEST', loginSaga);
//   yield takeEvery('REGISTER_REQUEST', registerSaga);
// }
