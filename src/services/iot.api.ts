import { IotSession } from '../redux/iot/iot.types';

export const fetchIotSession = async (
  jwtToken: string,
  // deviceId: string,
): Promise<IotSession> => {
  const res = await fetch('https://testapi.liftor.in/api/iot/session', {
    headers: {
      Authorization: `Bearer ${jwtToken}`,
      // 'x-device-id': deviceId,
    },
  });

  console.log(res);
  if (!res.ok) {
    throw new Error('Failed to fetch IoT session');
  }

  return res.json() as any;
};
