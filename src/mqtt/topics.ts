export const systemPingTopic = (userId: string) => `user/${userId}/system/ping`;

export const systemStatusTopic = (userId: string) =>
  `user/${userId}/system/status`;

export const rideStatusTopic = (userId: string, rideId: string) =>
  `user/${userId}/ride/${rideId}/status`;

export const rideEventsTopic = (userId: string, rideId: string) =>
  `user/${userId}/ride/${rideId}/events`;
