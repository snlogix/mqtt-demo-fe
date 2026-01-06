import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

type Props = {
  order: {
    orderId: string;
    driverLocation?: {
      latitude: number;
      longitude: number;
    };
  };
};

export default function LiveMap({ order }: Props) {
  const region = useMemo(() => {
    if (order?.driverLocation) {
      return {
        latitude: order.driverLocation.latitude,
        longitude: order.driverLocation.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      };
    }

    // fallback (India center)
    return {
      latitude: 21.1702,
      longitude: 72.8311,
      latitudeDelta: 0.05,
      longitudeDelta: 0.05,
    };
  }, [order]);

  return (
    <View style={styles.container}>
      <MapView style={StyleSheet.absoluteFillObject} region={region}>
        {order?.driverLocation && (
          <Marker
            coordinate={order.driverLocation}
            title={`Order ${order.orderId}`}
          />
        )}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
