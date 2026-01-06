import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { connectRequested } from './redux/iot/iot.slice';

export default function MqttBootstrap() {
  const dispatch = useDispatch();

  const userId = useSelector((state: any) => state.auth.userId);
  const jwtToken = useSelector((state: any) => state.auth.token);
  // const deviceId = useSelector((state: any) => state.device.id);

  useEffect(() => {
    if (!userId || !jwtToken) return;

    // 🔑 Single entry point to IoT lifecycle
    dispatch(
      connectRequested({
        jwtToken,
        // deviceId,
      }),
    );
    // dispatch({
    //   type: 'MQTT_CONNECT',
    //   payload: {
    //     jwtToken,
    //   },
    // });
  }, [userId, jwtToken, dispatch]);

  return null;
}
