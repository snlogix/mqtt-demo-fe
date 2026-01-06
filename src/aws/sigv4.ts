import aws4 from 'aws4';

export function createSignedUrl({
  endpoint,
  region,
  credentials,
  clientId,
}: {
  endpoint: string;
  region: string;
  credentials: {
    accessKeyId: string;
    secretAccessKey: string;
    sessionToken: string;
  };
  clientId: string;
}) {
  const url = `wss://${endpoint}/mqtt`;

  const opts = {
    host: endpoint,
    path: '/mqtt',
    service: 'iotdevicegateway',
    region,
    signQuery: true,
  };

  aws4.sign(opts, credentials);

  return `${url}?${opts.path.split('?')[1]}`;
}
