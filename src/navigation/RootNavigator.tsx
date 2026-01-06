import React from 'react';
import { useSelector } from 'react-redux';
import AuthNavigator from './AuthNavigator';
import AppNavigator from './AppNavigator';
import { RootState } from '../app/store';
import SplashScreen from '../screens/SplashScreen';

export default function RootNavigator() {
  const { userId, loading } = useSelector((state: RootState) => state.auth);

  // 🟡 App bootstrapping (token restore, etc.)
  if (loading) {
    return <SplashScreen />;
  }

  return userId ? <AppNavigator /> : <AuthNavigator />;
}
