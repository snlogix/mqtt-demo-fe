import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  useColorScheme,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { darkTheme, lightTheme } from '../../utils/theme';
import { useDispatch } from 'react-redux';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const dispatch = useDispatch();
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? darkTheme : lightTheme;

  const [loading, setLoading] = useState(false);

  const onBookRide = async () => {
    try {
      setLoading(true);

      dispatch({ type: 'BOOK_RIDE_REQUEST' });
      // console.log(res);
      // navigation.navigate('OrderTracking', {
      //   orderId: res._id,
      // });
    } catch (err) {
      console.log(err);
      alert('Failed to book ride. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const openOrder = () => {
    navigation.navigate('OrderList');
  };

  const onLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: () => dispatch({ type: 'LOGOUT' }),
      },
    ]);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={styles.topRight}>
        <TouchableOpacity onPress={onLogout} activeOpacity={0.7}>
          <Text style={[styles.logoutText, { color: theme.danger }]}>
            Logout
          </Text>
        </TouchableOpacity>
      </View>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.textPrimary }]}>
          Track your delivery
        </Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          Real-time updates from pickup to drop
        </Text>
      </View>

      {/* CTA Buttons */}
      <View style={styles.actionContainer}>
        {/* Book Ride */}
        <TouchableOpacity
          style={[styles.primaryButton, { backgroundColor: theme.primary }]}
          onPress={onBookRide}
          disabled={loading}
          activeOpacity={0.85}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Book Ride</Text>
          )}
        </TouchableOpacity>

        {/* Track Existing */}
        <TouchableOpacity
          style={[styles.secondaryButton, { borderColor: theme.border }]}
          onPress={openOrder}
        >
          <Text style={[styles.secondaryText, { color: theme.textPrimary }]}>
            Track Existing Order
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'space-between',
  },

  header: {
    marginTop: 40,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
  },

  subtitle: {
    fontSize: 16,
    marginTop: 8,
    lineHeight: 22,
  },

  actionContainer: {
    marginBottom: 40,
  },

  primaryButton: {
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: 'center',
  },
  topRight: {
    position: 'absolute',
    top: 16,
    right: 20,
    zIndex: 10,
  },

  logoutText: {
    fontSize: 14,
    fontWeight: '700',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
  },
  secondaryButton: {
    marginTop: 14,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1,
  },

  secondaryText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
