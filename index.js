/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import 'react-native-get-random-values';
import { Buffer } from 'buffer';
import './shim';
global.Buffer = Buffer;
global.process = global.process || {};

AppRegistry.registerComponent(appName, () => App);
