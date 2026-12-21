import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../constants/colors';

/**
 * Shared peach-background, keyboard-aware, scrollable white-card layout
 * with optional top-left back chevron and header slot (e.g. SetupProgress).
 */
export default function ScreenCardLayout({
  onBack,
  headerSlot,
  children,
  centerCard = false,
}) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={colors.peachBg}
        translucent={false}
      />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            centerCard && styles.centerContent,
            {
              paddingTop: Math.max(insets.top + 8, 16),
              paddingBottom: Math.max(insets.bottom + 18, 24),
            },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {(onBack || headerSlot) ? (
            <View style={styles.topBar}>
              {onBack ? (
                <Pressable
                  onPress={onBack}
                  hitSlop={12}
                  accessibilityRole="button"
                  accessibilityLabel="Go back"
                  style={styles.backButton}
                >
                  <View style={styles.backChevron} />
                </Pressable>
              ) : null}

              {headerSlot ? (
                <View style={styles.headerSlot}>{headerSlot}</View>
              ) : null}
            </View>
          ) : null}

          <View style={styles.card}>{children}</View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.peachBg,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 14,
  },
  centerContent: {
    justifyContent: 'center',
  },
  topBar: {
    marginBottom: 14,
  },
  backButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  backChevron: {
    width: 11,
    height: 11,
    borderLeftWidth: 1.8,
    borderBottomWidth: 1.8,
    borderColor: colors.textPrimary,
    transform: [{ rotate: '45deg' }, { translateX: 3 }],
  },
  headerSlot: {
    alignItems: 'center',
    marginTop: 2,
  },
  card: {
    backgroundColor: colors.cardBg,
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingTop: 24,
    paddingBottom: 24,
  },
});
