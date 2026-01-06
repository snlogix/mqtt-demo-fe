import crypto from 'crypto-js';

const hmac = (key: any, msg: string) => crypto.HmacSHA256(msg, key);

const sha256 = (msg: string) => crypto.SHA256(msg).toString();

export function signIotUrl({
  endpoint,
  region,
  accessKeyId,
  secretAccessKey,
  sessionToken,
}: any) {
  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
  const date = amzDate.slice(0, 8);

  const service = 'iotdevicegateway';
  const algorithm = 'AWS4-HMAC-SHA256';
  const scope = `${date}/${region}/${service}/aws4_request`;

  const query =
    `X-Amz-Algorithm=${algorithm}` +
    `&X-Amz-Credential=${encodeURIComponent(`${accessKeyId}/${scope}`)}` +
    `&X-Amz-Date=${amzDate}` +
    `&X-Amz-SignedHeaders=host`;

  const canonicalRequest = `GET\n/mqtt\n${query}\nhost:${endpoint}\n\nhost\n${sha256(
    '',
  )}`;

  const stringToSign = `${algorithm}\n${amzDate}\n${scope}\n${sha256(
    canonicalRequest,
  )}`;

  const kDate = hmac(`AWS4${secretAccessKey}`, date);
  const kRegion = hmac(kDate, region);
  const kService = hmac(kRegion, service);
  const kSigning = hmac(kService, 'aws4_request');

  const signature = hmac(kSigning, stringToSign).toString();

  let url = `wss://${endpoint}/mqtt?${query}&X-Amz-Signature=${signature}`;

  if (sessionToken) {
    url += `&X-Amz-Security-Token=${encodeURIComponent(sessionToken)}`;
  }

  return url;
}
