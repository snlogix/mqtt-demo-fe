import { useEffect } from 'react';
import { TOPICS } from '../mqtt/topics';

export const useOrderTracking = (client: any, userId: string) => {
  useEffect(() => {
    if (!client || !userId) return;

    client.subscribe(TOPICS.userEvents(userId), { qos: 1 });

    return () => {
      client.unsubscribe(TOPICS.userEvents(userId));
    };
  }, [client, userId]);
};
