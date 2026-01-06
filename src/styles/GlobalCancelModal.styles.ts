import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  /* ---------- Overlay ---------- */
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* ---------- Modal Container ---------- */
  modal: {
    width: '82%',
    padding: 20,
    borderRadius: 20,
    elevation: 6, // Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
  },

  /* ---------- Title ---------- */
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 6,
    textAlign: 'center',
  },

  /* ---------- Text ---------- */
  modalText: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
  },

  /* ---------- Button ---------- */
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
});
