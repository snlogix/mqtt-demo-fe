const initialState = { driverLocation: null };

export default function trackingReducer(state = initialState, action: any) {
  switch (action.type) {
    case 'DRIVER_LOCATION_UPDATE':
      return { driverLocation: action.payload };
    default:
      return state;
  }
}
