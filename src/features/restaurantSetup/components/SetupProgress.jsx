import { StyleSheet, View } from 'react-native';
import { colors } from '../../../shared/constants/colors';

/**
 * Three-segment progress bar for Restaurant Setup steps (1, 2, 3).
 */
export default function SetupProgress({ currentStep = 1 }) {
  return (
    <View style={styles.container}>
      {[1, 2, 3].map((step) => {
        const isActive = step === currentStep;
        return (
          <View
            key={step}
            style={[
              styles.segment,
              isActive ? styles.activeSegment : styles.inactiveSegment,
            ]}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  segment: {
    width: 44,
    height: 4,
    borderRadius: 2,
  },
  activeSegment: {
    backgroundColor: colors.primary,
  },
  inactiveSegment: {
    backgroundColor: colors.stepInactive,
  },
});
