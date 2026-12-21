import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import OnboardingPagination from './OnboardingPagination';

const CREAM = '#FFF8F0';
const CHARCOAL = '#222226';
const MUTED_GREY = '#5C5A5E';

/**
 * Shared layout for Screen 2 ("More Orders, Less Hassle")
 * and Screen 3 ("Grow your Restaurant").
 */
export default function OnboardingSlideView({
  title,
  subtitle,
  imageSource,
  imageAspectRatio = 1,
  fullWidthImage = false,
  activeIndex,
  onSelectPage,
  onNext,
}) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const isCompact = height < 700;
  const headingSize = width < 360 ? 30 : 35;
  const topPadding = Math.max(
    insets.top + (isCompact ? 24 : 32),
    Math.round(height * 0.11),
  );
  const bottomPadding = Math.max(
    insets.bottom + 18,
    Math.round(height * 0.055),
  );

  const targetImageWidth = fullWidthImage ? width : Math.round(width * 0.88);
  const maxImageHeight = Math.round(height * (isCompact ? 0.45 : 0.51));
  const rawImageHeight = Math.round(targetImageWidth / imageAspectRatio);
  const finalImageHeight = Math.min(rawImageHeight, maxImageHeight);
  const finalImageWidth =
    finalImageHeight < rawImageHeight
      ? Math.round(finalImageHeight * imageAspectRatio)
      : targetImageWidth;

  return (
    <View
      style={[
        styles.container,
        {
          width,
          paddingTop: topPadding,
          paddingBottom: bottomPadding,
        },
      ]}
    >
      <View style={styles.textSection}>
        <Text
          style={[
            styles.heading,
            { fontSize: headingSize, lineHeight: headingSize + 9 },
          ]}
        >
          {title}
        </Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>

      <Pressable
        style={styles.illustrationWrapper}
        onPress={onNext}
        accessibilityRole="button"
        accessibilityLabel={`${title}, tap to continue`}
      >
        <Image
          source={imageSource}
          style={{ width: finalImageWidth, height: finalImageHeight }}
          resizeMode="contain"
        />
      </Pressable>

      <View style={styles.footer}>
        <OnboardingPagination
          activeIndex={activeIndex}
          onSelectPage={onSelectPage}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: CREAM,
    justifyContent: 'space-between',
  },
  textSection: {
    paddingHorizontal: 28,
  },
  heading: {
    fontWeight: '700',
    color: CHARCOAL,
    letterSpacing: -0.6,
  },
  subtitle: {
    marginTop: 14,
    fontSize: 16,
    lineHeight: 23,
    color: MUTED_GREY,
    fontWeight: '400',
  },
  illustrationWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    paddingTop: 8,
    alignItems: 'center',
  },
});
