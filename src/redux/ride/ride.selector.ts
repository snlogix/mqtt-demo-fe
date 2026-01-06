export const selectCurrentRide = (state: any) => state.ride.currentRide;
export const selectRideHistory = (state: any) => state.ride.history;
export const selectRideDetails = (state: any) => state.ride.details;

export const selectRideLoading = (state: any) => state.ride.loading;
export const selectRideHistoryLoading = (state: any) =>
  state.ride.historyLoading;
export const selectRideDetailsLoading = (state: any) =>
  state.ride.detailsLoading;
