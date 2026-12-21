import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';

/**
 * Bulk Upload Menu Items modal with sample CSV download and browse area.
 */
export default function BulkUploadScreen({ visible = true, onClose }) {
  const handleDownloadSample = () => {
    Alert.alert(
      'Sample CSV',
      'Sample CSV download requires backend/filesystem integration.'
    );
  };

  const handleBrowse = () => {
    Alert.alert(
      'Select CSV',
      'CSV file picker requires react-native-document-picker.'
    );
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
            <Text style={styles.title}>Bulk Upload Menu Items</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Text style={styles.closeText}>×</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            onPress={handleDownloadSample}
            style={styles.downloadLink}
            activeOpacity={0.7}
          >
            <Text style={styles.downloadText}>DOWNLOAD SAMPLE CSV</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.dropZone}
            onPress={handleBrowse}
            activeOpacity={0.8}
          >
            <Text style={styles.dropTitle}>
              Drop file here or click to <Text style={styles.browse}>Browse</Text>
            </Text>
            <Text style={styles.dropSub}>CSV — up to 10 MB</Text>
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
  downloadLink: { alignSelf: 'flex-end', marginBottom: 8 },
  downloadText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#1E3A5F',
    textDecorationLine: 'underline',
  },
  dropZone: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#E5B8B0',
    borderRadius: 10,
    backgroundColor: '#FFF9F6',
    paddingVertical: 32,
    alignItems: 'center',
  },
  dropTitle: { fontSize: 13.5, color: '#4A4A4A', marginBottom: 6 },
  browse: { fontWeight: '700', color: '#111111' },
  dropSub: { fontSize: 11.5, color: '#777777' },
});
