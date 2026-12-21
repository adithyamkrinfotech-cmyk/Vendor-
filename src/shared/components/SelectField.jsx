import { useState } from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';

/**
 * Reusable dropdown select field using React Native's built-in Modal.
 */
export default function SelectField({
  label,
  required = false,
  value,
  placeholder,
  options = [],
  onSelect,
  error,
}) {
  const [visible, setVisible] = useState(false);

  const handleChoose = (item) => {
    onSelect?.(item);
    setVisible(false);
  };

  return (
    <View style={styles.container}>
      {label ? (
        <Text style={styles.label}>
          {label}
          {required ? <Text style={styles.asterisk}> *</Text> : null}
        </Text>
      ) : null}

      <Pressable
        onPress={() => setVisible(true)}
        accessibilityRole="button"
        accessibilityLabel={label || placeholder}
        style={[styles.trigger, error && styles.triggerError]}
      >
        <Text style={[styles.valueText, !value && styles.placeholderText]}>
          {value || placeholder}
        </Text>
        <View style={styles.chevronDown} />
      </Pressable>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <Pressable
          style={styles.backdrop}
          onPress={() => setVisible(false)}
        >
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>{label || placeholder}</Text>
            <FlatList
              data={options}
              keyExtractor={(item) => item}
              renderItem={({ item }) => {
                const isSelected = item === value;
                return (
                  <Pressable
                    onPress={() => handleChoose(item)}
                    style={[
                      styles.optionRow,
                      isSelected && styles.optionRowSelected,
                    ]}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        isSelected && styles.optionTextSelected,
                      ]}
                    >
                      {item}
                    </Text>
                  </Pressable>
                );
              }}
            />
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 14,
  },
  label: {
    fontSize: typography.sizes.label,
    fontWeight: typography.weights.medium,
    color: colors.textPrimary,
    marginBottom: 6,
  },
  asterisk: {
    color: colors.primary,
  },
  trigger: {
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.cardBg,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  triggerError: {
    borderColor: colors.error,
  },
  valueText: {
    fontSize: typography.sizes.input,
    color: colors.textPrimary,
    flex: 1,
  },
  placeholderText: {
    color: colors.textMuted,
  },
  chevronDown: {
    width: 8,
    height: 8,
    borderRightWidth: 1.6,
    borderBottomWidth: 1.6,
    borderColor: colors.textPrimary,
    transform: [{ rotate: '45deg' }, { translateY: -2 }],
    marginLeft: 8,
  },
  errorText: {
    marginTop: 5,
    fontSize: typography.sizes.helper,
    color: colors.error,
  },
  backdrop: {
    flex: 1,
    backgroundColor: colors.backdrop,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  sheet: {
    backgroundColor: colors.cardBg,
    borderRadius: 14,
    paddingVertical: 14,
    maxHeight: '60%',
  },
  sheetTitle: {
    fontSize: typography.sizes.sectionTitle,
    fontWeight: typography.weights.semibold,
    color: colors.textPrimary,
    paddingHorizontal: 16,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  optionRow: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  optionRowSelected: {
    backgroundColor: colors.uploadBg,
  },
  optionText: {
    fontSize: typography.sizes.input,
    color: colors.textPrimary,
  },
  optionTextSelected: {
    color: colors.primary,
    fontWeight: typography.weights.semibold,
  },
});
