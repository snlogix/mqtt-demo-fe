import React from 'react';
import { Provider } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';

import { store } from './src/app/store';
import AppRoot from './src/AppRoot';
import MqttBootstrap from './src/MqttBootstrap';
import GlobalCancelModal from './src/components/GlobalCancelModal';

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        {/* <MqttBootstrap /> */}
        <AppRoot />
        <GlobalCancelModal />
      </NavigationContainer>
    </Provider>
  );
}
