import React from 'react';
import { Modal, View, Text, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useColorScheme } from 'react-native';
import { darkTheme, lightTheme } from '../utils/theme';
import { styles } from '../styles/GlobalCancelModal.styles';
// import { styles } from './styles'; // reuse your styles

export default function GlobalCancelModal() {
  const dispatch = useDispatch();
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? darkTheme : lightTheme;

  const { showCancelModal, cancelledRideId } = useSelector((s: any) => s.ride);

  if (!showCancelModal) return null;

  return (
    <Modal visible transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={[styles.modal, { backgroundColor: theme.cardBg }]}>
          <Text style={[styles.modalTitle, { color: theme.textPrimary }]}>
            Ride Cancelled
          </Text>

          <Text style={[styles.modalText, { color: theme.textSecondary }]}>
            Your ride {cancelledRideId} has been cancelled.
          </Text>

          <TouchableOpacity
            style={[styles.modalButton, { backgroundColor: theme.danger }]}
            onPress={() => dispatch({ type: 'HIDE_CANCEL_MODAL' })}
          >
            <Text style={styles.modalButtonText}>OK</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
