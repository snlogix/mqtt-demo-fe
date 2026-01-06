process.env.AWS_CRT_TLS_ENABLE_IPV6 = '0';

import { mqtt5 } from 'aws-crt';
import { AwsIotMqtt5ClientConfigBuilder } from 'aws-crt/dist/native/aws_iot_mqtt5';

type Params = {
  endpoint: string;
  clientId: string;
};

export function createMqttClient({ endpoint, clientId }: Params) {
  const builder =
    AwsIotMqtt5ClientConfigBuilder.newWebsocketMqttBuilderWithSigv4Auth(
      endpoint,
    ).withConnectProperties({
      clientId,
      keepAliveIntervalSeconds: 30,
    });

  const client = new mqtt5.Mqtt5Client(builder.build());
  client.start();

  return client;
}
