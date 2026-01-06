import {
  GET_RIDE_HISTORY_FAILURE,
  GET_RIDE_HISTORY_REQUEST,
  GET_RIDE_HISTORY_SUCCESS,
  RIDE_STATUS_EVENT,
} from './ride.types';

type RideState = {
  currentRide: any | null;
  history: any[];
  details: any | null;

  loading: boolean;
  historyLoading: boolean;
  detailsLoading: boolean;
  showCancelModal: boolean;
  cancelledRideId: string | null;
  error: string | null;
};

const initialState: RideState = {
  currentRide: null,
  history: [],
  details: {},

  loading: false,
  historyLoading: false,
  detailsLoading: false,
  showCancelModal: false,
  cancelledRideId: null,
  error: null,
};

export default function rideReducer(
  state = initialState,
  action: any,
): RideState {
  switch (action.type) {
    /* ---------- BOOK RIDE ---------- */
    case 'BOOK_RIDE_REQUEST':
      return {
        ...state,
        loading: true,
        error: null,
      };

    case 'BOOK_RIDE_SUCCESS':
      return {
        ...state,
        loading: false,
        currentRide: action.payload,
      };

    case 'BOOK_RIDE_FAILURE':
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case 'HIDE_CANCEL_MODAL':
      return {
        ...state,
        showCancelModal: false,
        cancelledRideId: null,
      };
    /* ---------- RIDE HISTORY ---------- */
    case GET_RIDE_HISTORY_REQUEST:
      return {
        ...state,
        historyLoading: true,
        error: null,
      };

    case GET_RIDE_HISTORY_SUCCESS:
      return {
        ...state,
        historyLoading: false,
        history: action.payload,
      };

    case GET_RIDE_HISTORY_FAILURE:
      return {
        ...state,
        historyLoading: false,
        error: action.payload,
      };

    case RIDE_STATUS_EVENT: {
      const { rideId, status, showStatus } = action.payload;
      console.log(rideId, status, showStatus, state);

      return {
        ...state,
        showCancelModal: status === 'cancelled',
        cancelledRideId: status === 'cancelled' ? rideId : null,
        currentRide:
          state.currentRide?._id === rideId
            ? { ...state.currentRide, status, showStatus }
            : state.currentRide,

        details:
          state.details?._id === rideId
            ? { ...state.details, status, showStatus }
            : state.details,

        history: state.history?.map(ride =>
          ride._id === rideId ? { ...ride, status, showStatus } : ride,
        ),
      };
    }
    /* ---------- RIDE DETAILS ---------- */
    case 'GET_RIDE_DETAILS_REQUEST':
      return {
        ...state,
        detailsLoading: true,
        error: null,
      };

    case 'GET_RIDE_DETAILS_SUCCESS':
      return {
        ...state,
        detailsLoading: false,
        details: action.payload,
      };

    case 'GET_RIDE_DETAILS_FAILURE':
      return {
        ...state,
        detailsLoading: false,
        error: action.payload,
      };

    /* ---------- RESET ---------- */
    case 'RESET_CURRENT_RIDE':
      return {
        ...state,
        currentRide: null,
        details: null,
      };

    default:
      return state;
  }
}
