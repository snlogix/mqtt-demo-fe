import 'aws-sdk';

declare module 'aws-sdk' {
  export class IotCredentials extends Credentials {
    accessKeyId: string;
    secretAccessKey: string;
    sessionToken: string;
    constructor(params: {
      endpoint: string;
      roleAlias: string;
      thingName: string;
    });

    refreshPromise(): Promise<void>;
  }
}
