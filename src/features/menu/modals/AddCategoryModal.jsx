import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';

const ADDON_TYPES = ['Single Select', 'Multi Select'];

/**
 * Modal for creating a new Add-on Category with name and selection type.
 */
export default function AddCategoryModal({ visible, onClose, onAddCategory }) {
  const [categoryName, setCategoryName] = useState('Base');
  const [typeIndex, setTypeIndex] = useState(0);

  const handleSubmit = () => {
    if (!categoryName.trim()) {
      Alert.alert('Validation Error', 'Add On Category Name is required.');
      return;
    }
    onAddCategory?.({
      name: categoryName.trim(),
      type: ADDON_TYPES[typeIndex],
    });
    setCategoryName('');
    onClose?.();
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
            <Text style={styles.title}>Add New Add On Category</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Text style={styles.closeText}>×</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Add On Category Name *</Text>
          <TextInput
            style={styles.input}
            value={categoryName}
            onChangeText={setCategoryName}
            placeholder="Base"
          />

          <Text style={styles.label}>Add On Type *</Text>
          <TouchableOpacity
            style={styles.selectBox}
            onPress={() => setTypeIndex((p) => (p + 1) % ADDON_TYPES.length)}
            activeOpacity={0.8}
          >
            <Text style={styles.selectText}>{ADDON_TYPES[typeIndex]}</Text>
            <Text style={styles.chevron}>⌄</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.submitBtn}
            onPress={handleSubmit}
            activeOpacity={0.85}
          >
            <Text style={styles.submitBtnText}>Add New Add On Category</Text>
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
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  title: { fontSize: 16.5, fontWeight: '700', color: '#111111' },
  closeBtn: {
    width: 26,
    height: 26,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: { fontSize: 16, color: '#666666', lineHeight: 18 },
  label: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#111111',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    marginBottom: 14,
    color: '#111111',
  },
  selectBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 18,
  },
  selectText: { fontSize: 14, color: '#111111' },
  chevron: { fontSize: 14, color: '#555555' },
  submitBtn: {
    backgroundColor: '#F45B49',
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
  },
  submitBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
});
