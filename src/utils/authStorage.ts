import AsyncStorage from '@react-native-async-storage/async-storage';

const AUTH_KEY = '@auth';

export const saveAuthToStorage = async (auth: {
  token: string;
  userId: any;
}) => {
  await AsyncStorage.setItem(AUTH_KEY, JSON.stringify(auth));
};

export const loadAuthFromStorage = async () => {
  const raw = await AsyncStorage.getItem(AUTH_KEY);
  return raw ? JSON.parse(raw) : null;
};

export const clearAuthStorage = async () => {
  await AsyncStorage.removeItem(AUTH_KEY);
};
