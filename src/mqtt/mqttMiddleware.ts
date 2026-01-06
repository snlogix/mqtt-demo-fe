export const mqttMiddleware =
  (store: { dispatch: (arg0: { type: string; payload: any }) => void }) =>
  (next: (arg0: any) => any) =>
  (action: { type: string; payload: { topic: any; data: any } }) => {
    if (action.type !== 'MQTT_MESSAGE') {
      return next(action);
    }

    const { topic, data } = action.payload;

    try {
      const payload = JSON.parse(data);

      // 🔥 Map topic + payload → domain action
      if (topic.includes('/events')) {
        store.dispatch({
          type: 'ORDER_UPDATED',
          payload,
        });
      }
    } catch (e) {
      console.error('Invalid MQTT payload', e);
    }

    return next(action);
  };
