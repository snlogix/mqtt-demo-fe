import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { connectRequested } from './redux/iot/iot.slice';
import RootNavigator from './navigation/RootNavigator';
import { getDeviceId } from './utils/device';

export default function AppRoot() {
  const dispatch = useDispatch();

  const { userId, token, hydrated } = useSelector((state: any) => state.auth);

  useEffect(() => {
    if (hydrated && token && userId) {
      const deviceId = getDeviceId();

      dispatch(
        connectRequested({
          jwtToken: token,
          deviceId,
        }),
      );
    }
  }, [hydrated, token, userId, dispatch]);

  return <RootNavigator />;
}
