// src/mqtt/client.ts
import awsIot from 'aws-iot-device-sdk';

let client: any = null;

export function createMqttClient(config: {
  endpoint: string;
  region: string;
  clientId: string;
  accessKeyId: string;
  secretAccessKey: string;
  sessionToken: string;
}) {
  client = new awsIot.device({
    host: config.endpoint,
    clientId: config.clientId,
    protocol: 'wss',
    region: config.region,

    accessKeyId: config.accessKeyId,
    secretKey: config.secretAccessKey,
    sessionToken: config.sessionToken,

    clean: true,
  });

  return client;
}

export function getMqttClient() {
  return client;
}

export function stopMqttClient() {
  if (client) {
    client.end(true);
    client = null;
  }
}

// import awsIot from 'aws-iot-device-sdk';
// // import keyPath from '../../liftor-iot-core-public.pem.key';

// export async function connectMqtt({
//   endpoint,
//   region,
//   accessKeyId,
//   secretAccessKey,
//   sessionToken,
//   clientId,
//   userId,
// }: any) {
//   // 🔐 Credentials provider (STS)
//   // const credentialsProvider = auth.AwsCredentialsProvider.newStatic(
//   //   accessKeyId,
//   //   secretAccessKey,
//   //   sessionToken,
//   // );
//   const client = new awsIot.device({
//     host: endpoint,
//     accessKeyId,
//     keyPath: '../../liftor-iot-core-public.pem.key',
//     certPath: '../../liftor-iot-core-certificate.pem.crt',
//     privateKey: '../../liftor-iot-core-public.pem.key',
//     clientId,
//     protocol: 'wss',
//     region,
//     secretKey: secretAccessKey,
//     sessionToken,
//     // keepalive: 30,
//     clean: true,
//     // debug: true,
//   });

//   console.log(`user/${userId}/system/ping`, `user/${userId}/system/status`);
//   client.on('connect', () => {
//     console.log('MQTT connected .....');
//     client.subscribe(`user/${userId}/system/ping`, { qos: 1 }, () => {
//       console.log('✅ Subscribed');
//     });
//     client.publish(`user/${userId}/system/status`, 'Testing from Mobile side');
//   });
//   // client.on('error', error => console.log('MQTT Error', error));
//   // client.on('offline', () => console.log('Offline'));
//   // client.on('reconnect', () => console.log('MQTT Reconnect'));
//   client.on('message', (topic, payload) => {
//     console.log('📩 Topic:', topic);
//     console.log('📦 Payload:', payload.toString());
//   });

//   return client;
//   // 🌐 IoT endpoint
//   //   const configBuilder =
//   //     iot.AwsIotMqttConnectionConfigBuilder.new_default_builder()
//   //       .with_endpoint(endpoint)
//   //       .with_credentials(region, accessKeyId, secretAccessKey, sessionToken)
//   //       .with_client_id(clientId)
//   //       .with_clean_session(true)
//   //       .with_keep_alive_seconds(30);

//   //   const config = configBuilder.build();

//   //   const client = new mqtt.MqttClient();
//   //   const connection = client.new_connection(config);

//   //   // Events
//   //   connection.on('connect', () => {
//   //     console.log('✅ MQTT connected');
//   //   });

//   //   connection.on('interrupt', error => {
//   //     console.log('⚠️ MQTT interrupted', error);
//   //   });
//   // ₹
//   //   connection.on('resume', () => {
//   //     console.log('🔄 MQTT resumed');
//   //   });

//   //   connection.on('disconnect', () => {
//   //     console.log('❌ MQTT disconnected');
//   //   });

//   //   await connection.connect();
//   //   return connection;
// }

// // import 'react-native-url-polyfill/auto';
// // // client.ts

// // export function connectMqtt({
// //   mqttUrl,
// //   clientId,
// // }: {
// //   mqttUrl: string;
// //   clientId: string;
// // }): Promise<WebSocket> {
// //   console.log('═══════════════════════════════════════════════════');
// //   console.log('🔍 URL ANALYSIS');
// //   console.log('═══════════════════════════════════════════════════');

// //   // Log the raw URL
// //   console.log('Raw URL received:');
// //   console.log(mqttUrl);
// //   console.log('');

// //   // Check for encoding issues
// //   console.log('URL length:', mqttUrl.length);
// //   console.log('Has spaces:', mqttUrl.includes(' '));
// //   console.log('Has newlines:', mqttUrl.includes('\n'));
// //   console.log('Has tabs:', mqttUrl.includes('\t'));
// //   console.log('Starts with wss://', mqttUrl.startsWith('wss://'));
// //   console.log('');

// //   // Parse and check each query parameter
// //   try {
// //     const url = new URL(mqttUrl);
// //     console.log('Parsed URL:');
// //     console.log('  Protocol:', url.protocol);
// //     console.log('  Hostname:', url.hostname);
// //     console.log('  Pathname:', url.pathname);
// //     console.log('  Search length:', url.search.length);
// //     console.log('');

// //     // Check critical parameters
// //     const params = [
// //       'X-Amz-Algorithm',
// //       'X-Amz-Credential',
// //       'X-Amz-Date',
// //       'X-Amz-Expires',
// //       'X-Amz-Signature',
// //       'X-Amz-SignedHeaders',
// //       'X-Amz-Security-Token',
// //     ];

// //     console.log('Query parameters:');
// //     params.forEach(param => {
// //       const value = url.searchParams.get(param);
// //       if (value) {
// //         if (param === 'X-Amz-Signature' || param === 'X-Amz-Security-Token') {
// //           console.log(`  ${param}: ${value.substring(0, 30)}...`);
// //         } else {
// //           console.log(`  ${param}: ${value}`);
// //         }
// //       } else {
// //         console.log(`  ${param}: ❌ MISSING`);
// //       }
// //     });

// //     console.log('');

// //     // Check if URL encoding is correct
// //     const decodedSearch = decodeURIComponent(url.search);
// //     const hasDoubleEncoding = decodedSearch.includes('%');
// //     console.log('Possibly double-encoded:', hasDoubleEncoding);
// //   } catch (e) {
// //     console.error('❌ Failed to parse URL:', e);
// //   }

// //   console.log('═══════════════════════════════════════════════════');
// //   console.log('');

// //   return new Promise((resolve, reject) => {
// //     console.log('🔌 Creating WebSocket...');

// //     // Try creating WebSocket
// //     let ws: WebSocket;
// //     try {
// //       // DON'T use subprotocol - might cause issues
// //       ws = new WebSocket(mqttUrl, {
// //         protocols: ['mqtt'],
// //       });
// //       console.log('✅ WebSocket object created', ws);
// //     } catch (error: any) {
// //       console.error('❌ Failed to create WebSocket:', error.message);
// //       reject(error);
// //       return;
// //     }

// //     const timeout = setTimeout(() => {
// //       console.log('❌ Connection timeout');
// //       ws.close();
// //       reject(new Error('Timeout'));
// //     }, 30000);

// //     ws.onopen = () => {
// //       console.log('✅ WebSocket OPENED');

// //       // Send MQTT CONNECT
// //       try {
// //         const packet = buildMqttConnectPacket(clientId);
// //         ws.send(packet);
// //         console.log('✅ MQTT CONNECT sent');
// //       } catch (error: any) {
// //         console.error('❌ Failed to send CONNECT:', error.message);
// //         clearTimeout(timeout);
// //         reject(error);
// //       }
// //     };

// //     ws.onmessage = event => {
// //       console.log('📨 Message received');

// //       try {
// //         let bytes: Uint8Array;

// //         if (event.data instanceof ArrayBuffer) {
// //           bytes = new Uint8Array(event.data);
// //         } else if (typeof event.data === 'string') {
// //           bytes = new Uint8Array(event.data.length);
// //           for (let i = 0; i < event.data.length; i++) {
// //             bytes[i] = event.data.charCodeAt(i);
// //           }
// //         } else {
// //           console.log('⚠️ Unexpected data type');
// //           return;
// //         }

// //         console.log('First byte:', bytes[0].toString(16));

// //         // Check for CONNACK (0x20)
// //         if (bytes[0] === 0x20) {
// //           console.log('');
// //           console.log('✅✅✅ CONNACK - CONNECTED! ✅✅✅');
// //           console.log('');
// //           clearTimeout(timeout);
// //           connected = true;
// //           resolve(ws);
// //         }
// //       } catch (error) {
// //         console.error('❌ Error processing message:', error);
// //       }
// //     };

// //     ws.onerror = (error: any) => {
// //       console.log('🔥 WebSocket ERROR');
// //       console.log('Error:', JSON.stringify(error, null, 2));
// //       clearTimeout(timeout);
// //       reject(error);
// //     };

// //     ws.onclose = event => {
// //       console.log('❌ WebSocket CLOSED');
// //       console.log('Code:', event.code);
// //       console.log('Reason:', event.reason);
// //       console.log('Clean:', event.wasClean);

// //       clearTimeout(timeout);
// //       if (!connected) {
// //         reject(new Error(`${event.code}: ${event.reason}`));
// //       }
// //     };

// //     let connected = false;
// //   });
// // }

// // function buildMqttConnectPacket(clientId: string): ArrayBuffer {
// //   const protocolName = 'MQTT';
// //   const protocolLevel = 4;
// //   const connectFlags = 0x02;
// //   const keepAlive = 60;

// //   const protocolNameLength = protocolName.length;
// //   const clientIdLength = clientId.length;
// //   const variableHeaderLength = 2 + protocolNameLength + 1 + 1 + 2;
// //   const payloadLength = 2 + clientIdLength;
// //   const remainingLength = variableHeaderLength + payloadLength;
// //   const totalLength = 1 + 1 + remainingLength;

// //   const packet = new Uint8Array(totalLength);
// //   let offset = 0;

// //   packet[offset++] = 0x10;
// //   packet[offset++] = remainingLength;
// //   packet[offset++] = 0x00;
// //   packet[offset++] = protocolNameLength;

// //   for (let i = 0; i < protocolNameLength; i++) {
// //     packet[offset++] = protocolName.charCodeAt(i);
// //   }

// //   packet[offset++] = protocolLevel;
// //   packet[offset++] = connectFlags;
// //   packet[offset++] = (keepAlive >> 8) & 0xff;
// //   packet[offset++] = keepAlive & 0xff;
// //   packet[offset++] = (clientIdLength >> 8) & 0xff;
// //   packet[offset++] = clientIdLength & 0xff;

// //   for (let i = 0; i < clientIdLength; i++) {
// //     packet[offset++] = clientId.charCodeAt(i);
// //   }

// //   return packet.buffer;
// // }

// // // client-paho.ts
// // // import Paho from 'react-native-paho-mqtt';
// // // import AsyncStorage from '@react-native-async-storage/async-storage';

// // // export async function connectMqtt({
// // //   mqttUrl,
// // //   clientId,
// // // }: {
// // //   mqttUrl: string;
// // //   clientId: string;
// // // }): Promise<any> {
// // //   console.log('═══════════════════════════════════════════════════');
// // //   console.log('🚀 Paho MQTT Connection');
// // //   console.log('═══════════════════════════════════════════════════');
// // //   console.log('URL:', mqttUrl);
// // //   console.log('ClientId:', clientId);

// // //   return new Promise(async (resolve, reject) => {
// // //     try {
// // //       // Initialize storage
// // //       const myStorage = {
// // //         setItem: (key: string, item: string) => AsyncStorage.setItem(key, item),
// // //         getItem: (key: string) => AsyncStorage.getItem(key),
// // //         removeItem: (key: string) => AsyncStorage.removeItem(key),
// // //       };

// // //       // Create client
// // //       const client = new Paho.Client(mqttUrl, clientId);

// // //       console.log('✅ Paho client created');

// // //       // Set up callbacks
// // //       client.onConnectionLost = (responseObject: any) => {
// // //         console.log('❌ Connection Lost');
// // //         console.log('Error code:', responseObject.errorCode);
// // //         console.log('Error message:', responseObject.errorMessage);
// // //       };

// // //       client.onMessageArrived = (message: any) => {
// // //         console.log('📨 Message Arrived');
// // //         console.log('Topic:', message.destinationName);
// // //         console.log('Payload:', message.payloadString);
// // //       };

// // //       // Connect options
// // //       const connectOptions = {
// // //         useSSL: true,
// // //         timeout: 30,
// // //         keepAliveInterval: 60,
// // //         cleanSession: true,
// // //         onSuccess: () => {
// // //           console.log('');
// // //           console.log('✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅');
// // //           console.log('✅       PAHO MQTT CONNECTED!         ✅');
// // //           console.log('✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅');
// // //           console.log('');
// // //           resolve(client);
// // //         },
// // //         onFailure: (error: any) => {
// // //           console.log('');
// // //           console.log('❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌');
// // //           console.log('❌      PAHO CONNECTION FAILED!       ❌');
// // //           console.log('❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌');
// // //           console.log('');
// // //           console.log('Error code:', error.errorCode);
// // //           console.log('Error message:', error.errorMessage);
// // //           console.log('Invocation context:', error.invocationContext);
// // //           console.log('');
// // //           reject(new Error(error.errorMessage));
// // //         },
// // //       };

// // //       console.log('🔌 Connecting with Paho...');
// // //       client.connect(connectOptions);
// // //     } catch (error: any) {
// // //       console.error('❌ Exception creating client:', error);
// // //       reject(error);
// // //     }
// // //   });
// // // }

// // // export function pahoSubscribe(client: any, topic: string, qos: number = 1) {
// // //   return new Promise((resolve, reject) => {
// // //     try {
// // //       console.log('📡 Subscribing to:', topic);

// // //       client.subscribe(topic, {
// // //         qos,
// // //         onSuccess: () => {
// // //           console.log('✅ Subscribed to:', topic);
// // //           resolve(true);
// // //         },
// // //         onFailure: (error: any) => {
// // //           console.error('❌ Subscribe failed:', error.errorMessage);
// // //           reject(error);
// // //         },
// // //       });
// // //     } catch (error) {
// // //       console.error('❌ Subscribe exception:', error);
// // //       reject(error);
// // //     }
// // //   });
// // // }

// // // export function pahoPublish(
// // //   client: any,
// // //   topic: string,
// // //   message: any,
// // //   qos: number = 1,
// // // ) {
// // //   try {
// // //     const payload =
// // //       typeof message === 'string' ? message : JSON.stringify(message);

// // //     console.log('📤 Publishing to:', topic);
// // //     console.log('Payload:', payload);

// // //     const pahoMessage = new Paho.Message(payload);
// // //     pahoMessage.destinationName = topic;
// // //     pahoMessage.qos = qos;

// // //     client.send(pahoMessage);
// // //     console.log('✅ Message sent');
// // //   } catch (error) {
// // //     console.error('❌ Publish failed:', error);
// // //     throw error;
// // //   }
// // // }

// // // client.ts - Enhanced WebSocket with proper headers
// // // export function connectMqtt({
// // //   mqttUrl,
// // //   clientId,
// // // }: {
// // //   mqttUrl: string;
// // //   clientId: string;
// // // }): Promise<WebSocket> {
// // //   console.log('═══════════════════════════════════════════════════');
// // //   console.log('🚀 Simple WebSocket MQTT Connection');
// // //   console.log('═══════════════════════════════════════════════════');
// // //   console.log('Endpoint:', mqttUrl.split('?')[0]);
// // //   console.log('ClientId:', clientId);
// // //   console.log('URL length:', mqttUrl.length);

// // //   // Log the URL components
// // //   try {
// // //     const url = new URL(mqttUrl);
// // //     console.log('Protocol:', url.protocol);
// // //     console.log('Host:', url.host);
// // //     console.log('Pathname:', url.pathname);
// // //     console.log(
// // //       'Search params count:',
// // //       Array.from(url.searchParams.keys()).length,
// // //     );

// // //     // Check for required AWS SigV4 parameters
// // //     const requiredParams = [
// // //       'X-Amz-Algorithm',
// // //       'X-Amz-Credential',
// // //       'X-Amz-Date',
// // //       'X-Amz-Expires',
// // //       'X-Amz-SignedHeaders',
// // //       'X-Amz-Signature',
// // //       'X-Amz-Security-Token',
// // //     ];

// // //     console.log('Checking required parameters:');
// // //     requiredParams.forEach(param => {
// // //       const value = url.searchParams.get(param);
// // //       console.log(`  ${param}: ${value ? '✅' : '❌'}`);
// // //     });
// // //   } catch (e) {
// // //     console.error('❌ Failed to parse URL:', e);
// // //   }

// // //   return new Promise((resolve, reject) => {
// // //     let ws: WebSocket;

// // //     try {
// // //       // Create WebSocket with MQTT subprotocol
// // //       // Try without subprotocol first - might be causing issues
// // //       console.log('🔌 Creating WebSocket (without subprotocol)...');
// // //       ws = new WebSocket(mqttUrl);

// // //       // Alternative: try with subprotocol
// // //       // ws = new WebSocket(mqttUrl, ['mqtt']);
// // //     } catch (error) {
// // //       console.error('❌ Failed to create WebSocket:', error);
// // //       reject(error);
// // //       return;
// // //     }

// // //     let connected = false;
// // //     let connectionTimeout: ReturnType<typeof setTimeout>;

// // //     connectionTimeout = setTimeout(() => {
// // //       if (!connected) {
// // //         console.log('❌ Connection timeout after 30 seconds');
// // //         ws.close();
// // //         reject(new Error('Connection timeout'));
// // //       }
// // //     }, 30000);

// // //     ws.onopen = () => {
// // //       console.log('✅ WebSocket OPENED');
// // //       console.log('ReadyState:', ws.readyState);
// // //       console.log('Protocol:', ws.protocol);
// // //       console.log('Extensions:', ws.extensions);

// // //       try {
// // //         const connectPacket = buildMqttConnectPacket(clientId);
// // //         console.log('📤 Sending MQTT CONNECT packet...');
// // //         console.log('Packet size:', connectPacket.byteLength, 'bytes');

// // //         ws.send(connectPacket);
// // //         console.log('✅ MQTT CONNECT packet sent');
// // //       } catch (error) {
// // //         console.error('❌ Error sending CONNECT packet:', error);
// // //         clearTimeout(connectionTimeout);
// // //         reject(error);
// // //       }
// // //     };

// // //     ws.onmessage = event => {
// // //       console.log('📨 Message received from server');
// // //       console.log('Data type:', typeof event.data);

// // //       try {
// // //         let bytes: Uint8Array;

// // //         if (event.data instanceof ArrayBuffer) {
// // //           bytes = new Uint8Array(event.data);
// // //         } else if (typeof event.data === 'string') {
// // //           bytes = new Uint8Array(event.data.length);
// // //           for (let i = 0; i < event.data.length; i++) {
// // //             bytes[i] = event.data.charCodeAt(i);
// // //           }
// // //         } else {
// // //           console.log('⚠️ Unexpected data type:', event.data);
// // //           return;
// // //         }

// // //         console.log(
// // //           'Packet hex:',
// // //           Array.from(bytes.slice(0, 10))
// // //             .map(b => b.toString(16).padStart(2, '0'))
// // //             .join(' '),
// // //         );
// // //         console.log('First byte:', bytes[0].toString(16));

// // //         if (bytes[0] === 0x20) {
// // //           console.log('');
// // //           console.log('✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅');
// // //           console.log('✅    CONNACK RECEIVED - CONNECTED!       ✅');
// // //           console.log('✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅');
// // //           console.log('Return code:', bytes[3]);

// // //           connected = true;
// // //           clearTimeout(connectionTimeout);
// // //           resolve(ws);
// // //         }
// // //       } catch (error) {
// // //         console.error('❌ Error processing message:', error);
// // //       }
// // //     };

// // //     ws.onerror = (error: any) => {
// // //       console.log('🔥🔥🔥 WebSocket ERROR 🔥🔥🔥');
// // //       console.log('Error object:', error);
// // //       console.log('Error type:', error.type);
// // //       console.log('Error message:', error.message);

// // //       clearTimeout(connectionTimeout);
// // //       if (!connected) {
// // //         reject(error);
// // //       }
// // //     };

// // //     ws.onclose = event => {
// // //       console.log('❌ WebSocket CLOSED');
// // //       console.log('Code:', event.code);
// // //       console.log('Reason:', event.reason || 'No reason provided');
// // //       console.log('Was clean:', event.wasClean);

// // //       // Decode WebSocket close codes
// // //       const closeCodeMeanings: Record<number, string> = {
// // //         1000: 'Normal Closure',
// // //         1001: 'Going Away',
// // //         1002: 'Protocol Error',
// // //         1003: 'Unsupported Data',
// // //         1006: 'Abnormal Closure (no close frame)',
// // //         1007: 'Invalid frame payload',
// // //         1008: 'Policy Violation',
// // //         1009: 'Message Too Big',
// // //         1011: 'Internal Server Error',
// // //         1015: 'TLS Handshake Failed',
// // //       };

// // //       console.log('Close meaning:', closeCodeMeanings[event.code] || 'Unknown');

// // //       clearTimeout(connectionTimeout);
// // //       if (!connected) {
// // //         reject(
// // //           new Error(
// // //             `WebSocket closed: ${event.code} - ${
// // //               event.reason || closeCodeMeanings[event.code] || 'Unknown'
// // //             }`,
// // //           ),
// // //         );
// // //       }
// // //     };
// // //   });
// // // }

// // // // Keep the same buildMqttConnectPacket function
// // // function buildMqttConnectPacket(clientId: string): ArrayBuffer {
// // //   const protocolName = 'MQTT';
// // //   const protocolLevel = 4;
// // //   const connectFlags = 0x02;
// // //   const keepAlive = 60;

// // //   const protocolNameLength = protocolName.length;
// // //   const clientIdLength = clientId.length;
// // //   const variableHeaderLength = 2 + protocolNameLength + 1 + 1 + 2;
// // //   const payloadLength = 2 + clientIdLength;
// // //   const remainingLength = variableHeaderLength + payloadLength;
// // //   const totalLength = 1 + 1 + remainingLength;

// // //   const packet = new Uint8Array(totalLength);
// // //   let offset = 0;

// // //   packet[offset++] = 0x10;
// // //   packet[offset++] = remainingLength;
// // //   packet[offset++] = 0x00;
// // //   packet[offset++] = protocolNameLength;

// // //   for (let i = 0; i < protocolNameLength; i++) {
// // //     packet[offset++] = protocolName.charCodeAt(i);
// // //   }

// // //   packet[offset++] = protocolLevel;
// // //   packet[offset++] = connectFlags;
// // //   packet[offset++] = (keepAlive >> 8) & 0xff;
// // //   packet[offset++] = keepAlive & 0xff;
// // //   packet[offset++] = (clientIdLength >> 8) & 0xff;
// // //   packet[offset++] = clientIdLength & 0xff;

// // //   for (let i = 0; i < clientIdLength; i++) {
// // //     packet[offset++] = clientId.charCodeAt(i);
// // //   }

// // //   return packet.buffer;
// // // }

// // // export function connectMqtt({
// // //   mqttUrl,
// // //   clientId,
// // // }: {
// // //   mqttUrl: string;
// // //   clientId: string;
// // // }) {
// // //   console.log('═══════════════════════════════════════════════════');
// // //   console.log('🚀 Simple WebSocket MQTT Connection');
// // //   console.log('═══════════════════════════════════════════════════');
// // //   console.log('URL:', mqttUrl.substring(0, 100) + '...');
// // //   console.log('ClientId:', clientId);

// // //   return new Promise((resolve, reject) => {
// // //     const ws = new WebSocket(mqttUrl, ['mqtt']);

// // //     let connected = false;
// // //     let timeout: NodeJS.Timeout;

// // //     // Connection timeout
// // //     timeout = setTimeout(() => {
// // //       if (!connected) {
// // //         console.log('❌ Connection timeout (30s)');
// // //         ws.close();
// // //         reject(new Error('Connection timeout'));
// // //       }
// // //     }, 30000);

// // //     ws.onopen = () => {
// // //       console.log('✅ WebSocket opened');

// // //       // Send MQTT CONNECT packet
// // //       const connectPacket = buildMqttConnectPacket(clientId);
// // //       ws.send(connectPacket);
// // //       console.log('📤 MQTT CONNECT packet sent');
// // //     };

// // //     ws.onmessage = event => {
// // //       console.log('📨 Message received:', event.data);

// // //       // Check if it's CONNACK
// // //       if (typeof event.data === 'string') {
// // //         const data = event.data;
// // //         // CONNACK packet starts with 0x20
// // //         if (data.charCodeAt(0) === 0x20) {
// // //           console.log('✅✅✅ CONNACK RECEIVED - CONNECTED! ✅✅✅');
// // //           connected = true;
// // //           clearTimeout(timeout);
// // //           resolve(ws);
// // //         }
// // //       }
// // //     };

// // //     ws.onerror = error => {
// // //       console.log('🔥 WebSocket error:', error);
// // //       clearTimeout(timeout);
// // //       if (!connected) {
// // //         reject(error);
// // //       }
// // //     };

// // //     ws.onclose = event => {
// // //       console.log('❌ WebSocket closed');
// // //       console.log('  Code:', event.code);
// // //       console.log('  Reason:', event.reason);
// // //       clearTimeout(timeout);
// // //       if (!connected) {
// // //         reject(new Error(`WebSocket closed: ${event.code} ${event.reason}`));
// // //       }
// // //     };
// // //   });
// // // }

// // // // Build MQTT CONNECT packet manually
// // // function buildMqttConnectPacket(clientId: string): ArrayBuffer {
// // //   const protocolName = 'MQTT';
// // //   const protocolLevel = 4; // MQTT 3.1.1
// // //   const connectFlags = 0x02; // Clean session
// // //   const keepAlive = 60;

// // //   // Calculate lengths
// // //   const clientIdLength = clientId.length;
// // //   const remainingLength = 10 + protocolName.length + clientIdLength;

// // //   // Build packet
// // //   const packet = new Uint8Array(2 + remainingLength);
// // //   let offset = 0;

// // //   // Fixed header
// // //   packet[offset++] = 0x10; // CONNECT packet type
// // //   packet[offset++] = remainingLength;

// // //   // Protocol name
// // //   packet[offset++] = 0;
// // //   packet[offset++] = protocolName.length;
// // //   for (let i = 0; i < protocolName.length; i++) {
// // //     packet[offset++] = protocolName.charCodeAt(i);
// // //   }

// // //   // Protocol level
// // //   packet[offset++] = protocolLevel;

// // //   // Connect flags
// // //   packet[offset++] = connectFlags;

// // //   // Keep alive
// // //   packet[offset++] = keepAlive >> 8;
// // //   packet[offset++] = keepAlive & 0xff;

// // //   // Client ID
// // //   packet[offset++] = clientIdLength >> 8;
// // //   packet[offset++] = clientIdLength & 0xff;
// // //   for (let i = 0; i < clientIdLength; i++) {
// // //     packet[offset++] = clientId.charCodeAt(i);
// // //   }

// // //   return packet.buffer;
// // // }

// // // // client.ts
// // // import { mqtt, iot } from 'aws-iot-device-sdk-v2';

// // // export async function connectAwsIoT({
// // //   credentials,
// // //   endpoint,
// // //   clientId,
// // // }: {
// // //   credentials: {
// // //     accessKeyId: string;
// // //     secretAccessKey: string;
// // //     sessionToken: string;
// // //   };
// // //   endpoint: string;
// // //   clientId: string;
// // // }) {
// // //   console.log('═══════════════════════════════════════════════════');
// // //   console.log('🚀 AWS IoT Device SDK v2 Connection');
// // //   console.log('═══════════════════════════════════════════════════');
// // //   console.log('Endpoint:', endpoint);
// // //   console.log('ClientId:', clientId);
// // //   console.log('Region: ap-south-1');

// // //   try {
// // //     // Create connection configuration for WebSocket with credentials
// // //     const config =
// // //       iot.AwsIotMqttConnectionConfigBuilder.new_builder_for_websocket()
// // //         .with_clean_session(true)
// // //         .with_client_id(clientId)
// // //         .with_endpoint(endpoint)
// // //         .with_credentials(
// // //           'ap-south-1',
// // //           credentials.accessKeyId,
// // //           credentials.secretAccessKey,
// // //           credentials.sessionToken,
// // //         )
// // //         .with_keep_alive_seconds(60)
// // //         .build();

// // //     console.log('✅ Configuration built');

// // //     // Create MQTT client
// // //     const client = new mqtt.MqttClient();
// // //     const connection = client.new_connection(config);

// // //     console.log('✅ Connection object created');

// // //     // Set up event handlers
// // //     connection.on('connect', session_present => {
// // //       console.log('');
// // //       console.log('✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅');
// // //       console.log('✅          CONNECTED TO AWS IOT!          ✅');
// // //       console.log('✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅');
// // //       console.log('Session present:', session_present);
// // //       console.log('Time:', new Date().toISOString());
// // //       console.log('');
// // //     });

// // //     connection.on('interrupt', error => {
// // //       console.log('⚠️ Connection interrupted:', error);
// // //     });

// // //     connection.on('resume', (return_code, session_present) => {
// // //       console.log('🔄 Connection resumed');
// // //       console.log('Return code:', return_code);
// // //       console.log('Session present:', session_present);
// // //     });

// // //     connection.on('disconnect', () => {
// // //       console.log('❌ Disconnected from AWS IoT Core');
// // //       console.log('Time:', new Date().toISOString());
// // //     });

// // //     connection.on('error', error => {
// // //       console.log('🔥 Connection error:', error);
// // //     });

// // //     // Connect
// // //     console.log('🔌 Connecting to AWS IoT Core...');
// // //     await connection.connect();
// // //     console.log('✅ Connection successful!');

// // //     return connection;
// // //   } catch (error: any) {
// // //     console.log('');
// // //     console.log('❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌');
// // //     console.log('❌         CONNECTION FAILED!             ❌');
// // //     console.log('❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌❌');
// // //     console.log('Error message:', error.message);
// // //     console.log('Error name:', error.name);
// // //     console.log('Error code:', error.code);
// // //     console.log('Full error:', error);
// // //     console.log('Stack:', error.stack);
// // //     console.log('');
// // //     throw error;
// // //   }
// // // }

// // // // Subscribe helper
// // // export async function subscribe(
// // //   connection: mqtt.MqttClientConnection,
// // //   topic: string,
// // //   onMessage: (topic: string, payload: Buffer) => void,
// // // ) {
// // //   try {
// // //     console.log('📡 Subscribing to:', topic);

// // //     await connection.subscribe(
// // //       topic,
// // //       mqtt.QoS.AtLeastOnce,
// // //       (topic, payload) => {
// // //         console.log('📨 Message received:');
// // //         console.log('  Topic:', topic);
// // //         console.log('  Payload:', payload.toString());
// // //         onMessage(topic, payload);
// // //       },
// // //     );

// // //     console.log('✅ Subscribed to:', topic);
// // //   } catch (error) {
// // //     console.error('❌ Subscribe failed:', error);
// // //     throw error;
// // //   }
// // // }

// // // // Publish helper
// // // export async function publish(
// // //   connection: mqtt.MqttClientConnection,
// // //   topic: string,
// // //   message: any,
// // // ) {
// // //   try {
// // //     const payload =
// // //       typeof message === 'string' ? message : JSON.stringify(message);

// // //     console.log('📤 Publishing to:', topic);
// // //     console.log('  Payload:', payload);

// // //     await connection.publish(topic, payload, mqtt.QoS.AtLeastOnce);

// // //     console.log('✅ Published successfully');
// // //   } catch (error) {
// // //     console.error('❌ Publish failed:', error);
// // //     throw error;
// // //   }
// // // }

// // // // // client.ts
// // // // import mqtt from 'react-native-mqtt';

// // // // export function connectMqtt({
// // // //   mqttUrl,
// // // //   clientId,
// // // // }: {
// // // //   mqttUrl: string;
// // // //   clientId: string;
// // // // }) {
// // // //   console.log('═══════════════════════════════════════════════════');
// // // //   console.log('🚀 MQTT CONNECTION ATTEMPT');
// // // //   console.log('═══════════════════════════════════════════════════');
// // // //   console.log('ClientId:', clientId);
// // // //   console.log('Endpoint:', mqttUrl.split('?')[0]);
// // // //   console.log('URL length:', mqttUrl.length);
// // // //   console.log('Full URL:', mqttUrl);

// // // //   // Parse and log URL params
// // // //   const urlParams = new URLSearchParams(mqttUrl.split('?')[1]);
// // // //   console.log('───────────────────────────────────────────────────');
// // // //   console.log('URL Parameters:');
// // // //   console.log('  X-Amz-Algorithm:', urlParams.get('X-Amz-Algorithm'));
// // // //   console.log(
// // // //     '  X-Amz-Credential:',
// // // //     urlParams.get('X-Amz-Credential')?.substring(0, 50) + '...',
// // // //   );
// // // //   console.log('  X-Amz-Date:', urlParams.get('X-Amz-Date'));
// // // //   console.log('  X-Amz-Expires:', urlParams.get('X-Amz-Expires'), 'seconds');
// // // //   console.log('  X-Amz-SignedHeaders:', urlParams.get('X-Amz-SignedHeaders'));
// // // //   console.log('═══════════════════════════════════════════════════');

// // // //   const options = {
// // // //     clientId: clientId,
// // // //     clean: true,
// // // //     reconnectPeriod: 5000,
// // // //     connectTimeout: 30000,
// // // //     protocol: 'wss' as const,
// // // //     protocolVersion: 4,
// // // //     keepalive: 60,
// // // //     rejectUnauthorized: true,
// // // //   };

// // // //   console.log('Connection options:', JSON.stringify(options, null, 2));

// // // //   const client = mqtt.connect(mqttUrl, options);

// // // //   // ═══════════════════════════════════════════════════════════
// // // //   // MQTT CLIENT EVENTS
// // // //   // ═══════════════════════════════════════════════════════════

// // // //   client.on('connect', connack => {
// // // //     console.log('✅ ✅ ✅ MQTT CONNECTED! ✅ ✅ ✅');
// // // //     console.log('CONNACK packet:', JSON.stringify(connack, null, 2));
// // // //     console.log('Session present:', connack.sessionPresent);
// // // //     console.log('Return code:', connack.returnCode);
// // // //   });

// // // //   client.on('reconnect', () => {
// // // //     console.log('🔄 MQTT RECONNECTING...');
// // // //     console.log('Attempt time:', new Date().toISOString());
// // // //   });

// // // //   client.on('close', () => {
// // // //     console.log('❌ MQTT CONNECTION CLOSED');
// // // //     console.log('Time:', new Date().toISOString());
// // // //   });

// // // //   client.on('disconnect', packet => {
// // // //     console.log('🔌 MQTT DISCONNECTED');
// // // //     console.log('Disconnect packet:', JSON.stringify(packet, null, 2));
// // // //   });

// // // //   client.on('offline', () => {
// // // //     console.log('📴 MQTT CLIENT OFFLINE');
// // // //     console.log('Time:', new Date().toISOString());
// // // //   });

// // // //   client.on('error', err => {
// // // //     console.log('🔥🔥🔥 MQTT ERROR 🔥🔥🔥');
// // // //     console.log('Error message:', err.message);
// // // //     console.log('Error name:', err.name);
// // // //     console.log('Error code:', (err as any).code);
// // // //     console.log('Error errno:', (err as any).errno);
// // // //     console.log('Error syscall:', (err as any).syscall);
// // // //     console.log(
// // // //       'Full error object:',
// // // //       JSON.stringify(err, Object.getOwnPropertyNames(err), 2),
// // // //     );
// // // //     console.log('Error stack:', err.stack);
// // // //   });

// // // //   client.on('end', () => {
// // // //     console.log('🛑 MQTT CONNECTION ENDED');
// // // //     console.log('Time:', new Date().toISOString());
// // // //   });

// // // //   client.on('message', (topic, message, packet) => {
// // // //     console.log('📨 MESSAGE RECEIVED');
// // // //     console.log('Topic:', topic);
// // // //     console.log('Message:', message.toString());
// // // //     console.log('Packet:', JSON.stringify(packet, null, 2));
// // // //   });

// // // //   client.on('packetsend', packet => {
// // // //     console.log('➡️ PACKET SENT');
// // // //     console.log('Command:', packet.cmd);
// // // //     console.log('Packet:', JSON.stringify(packet, null, 2));
// // // //   });

// // // //   client.on('packetreceive', packet => {
// // // //     console.log('⬅️ PACKET RECEIVED');
// // // //     console.log('Command:', packet.cmd);
// // // //     console.log('Packet:', JSON.stringify(packet, null, 2));
// // // //   });

// // // //   // ═══════════════════════════════════════════════════════════
// // // //   // WEBSOCKET STREAM EVENTS
// // // //   // ═══════════════════════════════════════════════════════════

// // // //   // Wait for stream to be available
// // // //   setTimeout(() => {
// // // //     if (client.stream) {
// // // //       console.log('───────────────────────────────────────────────────');
// // // //       console.log('🌊 WebSocket stream available, attaching listeners');
// // // //       console.log('───────────────────────────────────────────────────');

// // // //       client.stream.on('error', err => {
// // // //         console.log('🌊🔥 WEBSOCKET STREAM ERROR');
// // // //         console.log('Error message:', err.message);
// // // //         console.log('Error name:', err.name);
// // // //         console.log('Error code:', (err as any).code);
// // // //         console.log(
// // // //           'Full error:',
// // // //           JSON.stringify(err, Object.getOwnPropertyNames(err), 2),
// // // //         );
// // // //       });

// // // //       client.stream.on('close', (code?: number, reason?: string) => {
// // // //         console.log('🌊❌ WEBSOCKET STREAM CLOSED');
// // // //         console.log('Close code:', code);
// // // //         console.log('Close reason:', reason);
// // // //         console.log('Time:', new Date().toISOString());

// // // //         // WebSocket close codes reference
// // // //         if (code) {
// // // //           const closeReasons: { [key: number]: string } = {
// // // //             1000: 'Normal Closure',
// // // //             1001: 'Going Away',
// // // //             1002: 'Protocol Error',
// // // //             1003: 'Unsupported Data',
// // // //             1005: 'No Status Received',
// // // //             1006: 'Abnormal Closure',
// // // //             1007: 'Invalid frame payload data',
// // // //             1008: 'Policy Violation',
// // // //             1009: 'Message too big',
// // // //             1010: 'Missing Extension',
// // // //             1011: 'Internal Error',
// // // //             1012: 'Service Restart',
// // // //             1013: 'Try Again Later',
// // // //             1015: 'TLS Handshake Failed',
// // // //           };
// // // //           console.log('Close code meaning:', closeReasons[code] || 'Unknown');
// // // //         }
// // // //       });

// // // //       client.stream.on('open', () => {
// // // //         console.log('🌊✅ WEBSOCKET STREAM OPENED');
// // // //         console.log('Time:', new Date().toISOString());
// // // //       });

// // // //       client.stream.on('ping', data => {
// // // //         console.log('🌊🏓 WEBSOCKET PING');
// // // //         console.log('Data:', data);
// // // //       });

// // // //       client.stream.on('pong', data => {
// // // //         console.log('🌊🏓 WEBSOCKET PONG');
// // // //         console.log('Data:', data);
// // // //       });

// // // //       client.stream.on('data', data => {
// // // //         console.log('🌊📦 WEBSOCKET DATA');
// // // //         console.log('Data length:', data.length);
// // // //         console.log(
// // // //           'Data preview:',
// // // //           data.toString('hex').substring(0, 100) + '...',
// // // //         );
// // // //       });

// // // //       client.stream.on('end', () => {
// // // //         console.log('🌊🛑 WEBSOCKET STREAM ENDED');
// // // //         console.log('Time:', new Date().toISOString());
// // // //       });

// // // //       client.stream.on('timeout', () => {
// // // //         console.log('🌊⏱️ WEBSOCKET STREAM TIMEOUT');
// // // //         console.log('Time:', new Date().toISOString());
// // // //       });

// // // //       client.stream.on('drain', () => {
// // // //         console.log('🌊💧 WEBSOCKET STREAM DRAIN');
// // // //       });
// // // //     } else {
// // // //       console.log('⚠️ WebSocket stream not available yet');
// // // //     }
// // // //   }, 100);

// // // //   // ═══════════════════════════════════════════════════════════
// // // //   // ADDITIONAL DEBUG INFO
// // // //   // ═══════════════════════════════════════════════════════════

// // // //   console.log('───────────────────────────────────────────────────');
// // // //   console.log('Client info:');
// // // //   console.log('  Client ID from options:', client.options.clientId);
// // // //   console.log('  Protocol:', client.options.protocol);
// // // //   console.log('  Protocol version:', client.options.protocolVersion);
// // // //   console.log('  Keepalive:', client.options.keepalive);
// // // //   console.log('  Clean session:', client.options.clean);
// // // //   console.log('  Reconnect period:', client.options.reconnectPeriod);
// // // //   console.log('  Connect timeout:', client.options.connectTimeout);
// // // //   console.log('═══════════════════════════════════════════════════');

// // // //   return client;
// // // // }
