import React, { useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { GET_RIDE_HISTORY_REQUEST } from '../../redux/ride/ride.types';

export default function OrdersListScreen({ navigation }: any) {
  const dispatch = useDispatch();

  const rides = useSelector((state: any) => state.ride.history); // ✅ FIXED
  const loading = useSelector((state: any) => state.ride.historyLoading);

  // console.log('Rideds', rides);
  useEffect(() => {
    dispatch({ type: GET_RIDE_HISTORY_REQUEST });
  }, [dispatch]);

  /* ---------------- Loading ---------------- */
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  /* ---------------- Empty ---------------- */
  if (!rides || rides.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyText}>No rides found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={rides}
        keyExtractor={(item: any) => item._id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }: any) => {
          const pickup = item.pickupLocation?.address || 'Unknown pickup';
          const drop = item.dropoffLocation?.address || 'Unknown drop';

          return (
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('OrderTracking', {
                  rideId: item._id,
                })
              }
              style={styles.card}
            >
              {/* Ride ID */}
              <Text style={styles.rideId}>Ride ID: {item.rideId}</Text>

              {/* Locations */}
              <View style={styles.locationBlock}>
                <Text style={styles.label}>Pickup</Text>
                <Text style={styles.value}>{pickup}</Text>
              </View>

              <View style={styles.locationBlock}>
                <Text style={styles.label}>Drop</Text>
                <Text style={styles.value}>{drop}</Text>
              </View>

              {/* Status */}
              <View style={styles.statusRow}>
                <Text style={styles.status}>
                  Status: {item.status?.toUpperCase()}
                </Text>
                <Text style={styles.showStatus}>
                  {item.showStatus?.toUpperCase()}
                </Text>
              </View>

              {/* Time */}
              <Text style={styles.time}>
                {new Date(item.createdAt).toLocaleString()}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F5F6FA',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    elevation: 2,
  },
  rideId: {
    fontWeight: '700',
    marginBottom: 8,
    color: '#333',
  },
  locationBlock: {
    marginBottom: 6,
  },
  label: {
    fontSize: 12,
    color: '#999',
  },
  value: {
    fontSize: 14,
    color: '#333',
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  status: {
    fontSize: 13,
    fontWeight: '600',
    color: '#555',
  },
  showStatus: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2E86DE',
  },
  time: {
    marginTop: 6,
    fontSize: 11,
    color: '#888',
  },
});
