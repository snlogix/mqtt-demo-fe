import { RIDE_STATUS_EVENT } from '../redux/ride/ride.types';

export const routeMessage = (topic: string, payload: string) => {
  let data: any;

  try {
    data = JSON.parse(payload);
  } catch {
    return null;
  }
  if (data.type === 'REVOKE') {
    return { type: 'iot/deviceRevoked' };
  }

  if (topic.endsWith('/command')) {
    return {
      type: 'device/commandReceived',
      payload: data,
    };
  }

  if (topic.endsWith('/sync')) {
    return {
      type: 'sync/requested',
      payload: data,
    };
  }

  if (topic.endsWith('/system/ping')) {
    return {
      type: 'iot/pingReceived',
      payload: JSON.parse(payload),
    };
  }
  if (topic.includes('/status')) {
    return { type: RIDE_STATUS_EVENT, payload: data };
  }
  return null;
};
