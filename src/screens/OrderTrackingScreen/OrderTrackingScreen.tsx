import React, { useCallback, useEffect } from 'react';
import {
  View,
  StyleSheet,
  useColorScheme,
  BackHandler,
  Text,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';

import LiveMap from '../../components/LiveMap';
import MqttStatus from '../../components/MqttStatus';
import OrderStatus from '../../components/OrderStatus';
import { darkTheme, lightTheme } from '../../utils/theme';

export default function OrderTrackingScreen({ route, navigation }: any) {
  const { rideId } = route.params;
  const dispatch = useDispatch();

  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? darkTheme : lightTheme;

  const ride = useSelector((state: any) => state.ride.details);
  const loading = useSelector((state: any) => state.ride.detailsLoading);

  console.log(ride);
  /* ---------------- Fetch ride details ---------------- */
  useEffect(() => {
    dispatch({
      type: 'GET_RIDE_DETAILS_REQUEST',
      payload: { rideId },
    });
  }, [dispatch, rideId]);

  /* ---------------- Ride removed / completed ---------------- */
  useEffect(() => {
    if (!loading && !ride) {
      navigation.goBack();
    }
  }, [ride, loading, navigation]);

  /* ---------------- Android back handling ---------------- */
  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        navigation.goBack();
        return true;
      };

      const sub = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress,
      );

      return () => sub.remove();
    }, [navigation]),
  );

  /* ---------------- Loading ---------------- */
  if (loading) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: theme.screenBg }]}
      >
        <ActivityIndicator size="large" color={theme.primary} />
      </SafeAreaView>
    );
  }

  /* ---------------- Not found ---------------- */
  if (!ride) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: theme.screenBg }]}
      >
        <Text style={{ color: theme.textSecondary }}>Order not found</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.screenBg }]}
      edges={['top']}
    >
      {/* MAP */}
      <View style={styles.mapContainer}>
        <LiveMap order={ride} />

        <View style={[styles.mqttStatus, { backgroundColor: theme.overlayBg }]}>
          <MqttStatus />
        </View>
      </View>

      {/* STATUS */}
      <View style={[styles.bottomCard, { backgroundColor: theme.cardBg }]}>
        <OrderStatus order={ride} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  mapContainer: { flex: 1 },

  mqttStatus: {
    position: 'absolute',
    top: 16,
    right: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  bottomCard: {
    padding: 20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
});
