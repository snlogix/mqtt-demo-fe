// types/react-native-paho-mqtt.d.ts
declare module 'react-native-paho-mqtt' {
  export interface ConnectOptions {
    useSSL?: boolean;
    timeout?: number;
    keepAliveInterval?: number;
    cleanSession?: boolean;
    onSuccess?: () => void;
    onFailure?: (error: { errorCode: number; errorMessage: string }) => void;
  }

  export interface SubscribeOptions {
    qos?: number;
    onSuccess?: () => void;
    onFailure?: (error: { errorMessage: string }) => void;
  }

  export class Message {
    constructor(payload: string);
    destinationName: string;
    qos: number;
    payloadString: string;
  }

  export class Client {
    constructor(uri: string, clientId: string);
    connect(options: ConnectOptions): void;
    disconnect(): void;
    subscribe(topic: string, options?: SubscribeOptions): void;
    unsubscribe(topic: string): void;
    send(message: Message): void;
    onConnectionLost?: (response: {
      errorCode: number;
      errorMessage: string;
    }) => void;
    onMessageArrived?: (message: Message) => void;
  }

  export default {
    Client,
    Message,
  };
}
