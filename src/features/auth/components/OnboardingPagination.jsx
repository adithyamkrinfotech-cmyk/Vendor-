import { Pressable, StyleSheet, View } from 'react-native';

const ACTIVE_COLOR = '#FF563F';
const INACTIVE_COLOR = '#D4D2D4';

/**
 * Two-dot pagination indicator for the onboarding slides (Screens 2 and 3).
 */
export default function OnboardingPagination({ activeIndex = 0, onSelectPage }) {
  return (
    <View style={styles.container}>
      {[0, 1].map((index) => {
        const isActive = activeIndex === index;
        return (
          <Pressable
            key={index}
            onPress={() => onSelectPage?.(index)}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={`Onboarding step ${index + 1}`}
            style={[
              styles.dot,
              isActive ? styles.activeDot : styles.inactiveDot,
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
    gap: 14,
  },
  dot: {
    width: 13,
    height: 13,
    borderRadius: 6.5,
  },
  activeDot: {
    backgroundColor: ACTIVE_COLOR,
  },
  inactiveDot: {
    backgroundColor: INACTIVE_COLOR,
  },
});
