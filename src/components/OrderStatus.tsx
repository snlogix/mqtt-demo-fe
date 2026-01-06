import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import { darkTheme, lightTheme } from '../utils/theme';

type Props = {
  order: {
    rideId: string;
    status: string;
    eta?: string;
    showStatus?: string;
  } | null;
};

export default function OrderStatus({ order }: Props) {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? darkTheme : lightTheme;

  /* ---------- Empty ---------- */
  if (!order) {
    return (
      <View style={styles.empty}>
        <Text style={{ color: theme.textSecondary }}>No active ride</Text>
      </View>
    );
  }

  return (
    <>
      {/* 🧾 Ride Card */}
      <View
        style={[
          styles.card,
          { backgroundColor: theme.cardBg, borderColor: theme.border },
        ]}
      >
        <Text style={[styles.label, { color: theme.textSecondary }]}>
          Ride ID
        </Text>

        <Text style={[styles.orderId, { color: theme.textPrimary }]}>
          {order.rideId}
        </Text>

        {/* UI STATUS (showStatus) */}
        <Text style={[styles.status, { color: theme.textPrimary }]}>
          {order.status} - {order.showStatus}
        </Text>
      </View>
    </>
  );
}

export const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginHorizontal: 16,
    marginTop: 12,
    elevation: 3, // Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },

  label: {
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 0.5,
  },

  orderId: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 4,
  },

  status: {
    fontSize: 22,
    fontWeight: '700',
    marginTop: 8,
    textTransform: 'capitalize',
  },

  etaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },

  eta: {
    fontSize: 15,
    fontWeight: '600',
  },

  /* ---------- Empty State ---------- */
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },

  /* ---------- Modal ---------- */
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  modal: {
    width: '82%',
    padding: 20,
    borderRadius: 20,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 6,
    textAlign: 'center',
  },

  modalText: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
  },

  modalButton: {
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },

  modalButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  completed: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: '600',
  },
});
