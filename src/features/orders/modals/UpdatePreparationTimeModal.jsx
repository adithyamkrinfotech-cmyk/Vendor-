import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const PREP_OPTIONS = ['10 min', '15 min', '20 min', '25 min', '30 min'];

/**
 * Preparation time selection modal shown when accepting a New order.
 */
export default function UpdatePreparationTimeModal({
  visible,
  orderNumber = '#0000',
  mode = 'accept',
  initialTime = '15 min',
  onClose,
  onConfirmAccept,
}) {
  const [selectedTime, setSelectedTime] = useState(initialTime);

  const isUpdate = mode === 'update';
  const titleText = isUpdate
    ? `Update Time for order ${orderNumber}`
    : `Respond to order ${orderNumber}`;
  const buttonText = isUpdate ? 'Update Time' : 'Accept';

  const handleConfirm = () => {
    onConfirmAccept?.(selectedTime);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalCard}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>{titleText}</Text>
            <TouchableOpacity
              onPress={onClose}
              style={styles.closeBtn}
              activeOpacity={0.7}
            >
              <Text style={styles.closeText}>×</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.question}>How long will it take to prepare?</Text>

          <View style={styles.optionsRow}>
            {PREP_OPTIONS.map((option) => {
              const isSelected = option === selectedTime;
              return (
                <TouchableOpacity
                  key={option}
                  style={[
                    styles.optionPill,
                    isSelected ? styles.optionSelected : styles.optionUnselected,
                  ]}
                  onPress={() => setSelectedTime(option)}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.optionText,
                      isSelected && styles.optionTextSelected,
                    ]}
                  >
                    {option}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.readyHint}>
            Ready by 12:59 PM. We&apos;ll assign and time the rider accordingly.
          </Text>

          <TouchableOpacity
            style={styles.acceptBtn}
            onPress={handleConfirm}
            activeOpacity={0.85}
          >
            <Text style={styles.acceptBtnText}>{buttonText}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  modalCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111111',
  },
  closeBtn: {
    width: 26,
    height: 26,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    fontSize: 16,
    color: '#666666',
    lineHeight: 18,
  },
  question: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 12,
  },
  optionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  optionPill: {
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
  },
  optionSelected: {
    backgroundColor: '#F45B49',
    borderColor: '#F45B49',
  },
  optionUnselected: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E8B8B0',
  },
  optionText: {
    fontSize: 12.5,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  optionTextSelected: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  readyHint: {
    fontSize: 12,
    color: '#4A4A4A',
    marginBottom: 18,
    lineHeight: 17,
  },
  acceptBtn: {
    backgroundColor: '#F45B49',
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
  },
  acceptBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});
