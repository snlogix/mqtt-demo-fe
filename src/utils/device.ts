import DeviceInfo from 'react-native-device-info';

export const getDeviceId = () => {
  return DeviceInfo.getUniqueIdSync();
};
