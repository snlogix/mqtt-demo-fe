export interface IotSession {
  clientId: string;
  region: string;
  iotEndpoint: string;
  credentialEndpoint: string;
  roleAlias: string;
}

export interface AwsCredentials {
  accessKeyId: string;
  secretAccessKey: string;
  sessionToken: string;
  expiresAt: number;
}

export interface IotState {
  session: IotSession | null;
  credentials: AwsCredentials | null;
  connected: boolean;
  error: string | null;
}
