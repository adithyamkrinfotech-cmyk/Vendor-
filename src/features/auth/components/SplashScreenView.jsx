import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import SplashClocheLogo from './SplashClocheLogo';

const CREAM = '#FFF8F0';
const SOFT_PEACH = '#FCEEE4';
const CHARCOAL = '#29282B';

const BURGER_IMAGE = require('./splash_burger.jpg');
const BOTTOM_WAVE = require('./splash_bottom_wave.png');

/**
 * Screen 1 — Branded Splash Screen.
 * Matches the reference proportions: top-right soft peach accent,
 * centered cloche logo and tagline, burger & fries photography,
 * and smooth coral-red bottom wave.
 */
export default function SplashScreenView({ onContinue }) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const logoScale = width < 360 ? 0.9 : 1.05;
  const burgerHeight = Math.round(width * (492 / 648));
  const waveHeight = Math.round(width * (360 / 1080));
  const headerTop = Math.max(insets.top + 30, Math.round(height * 0.1));

  return (
    <Pressable
      style={styles.container}
      onPress={onContinue}
      accessibilityRole="button"
      accessibilityLabel="Splash screen, tap to continue"
    >
      {/* Subtle soft peach organic accent in top-right corner */}
      <View
        style={[
          styles.topRightPeach,
          { width: width * 0.44, height: width * 0.44 },
        ]}
        pointerEvents="none"
      />

      {/* Upper logo and tagline */}
      <View style={[styles.headerSection, { paddingTop: headerTop }]}>
        <SplashClocheLogo scale={logoScale} />
        <Text style={styles.tagline}>
          {'Partner and grow your\nbusiness'}
        </Text>
      </View>

      {/* Burger and fries photography positioned above the bottom wave */}
      <Image
        source={BURGER_IMAGE}
        style={[
          styles.burgerImage,
          {
            width,
            height: burgerHeight,
            bottom: Math.round(waveHeight * 0.52),
          },
        ]}
        resizeMode="cover"
      />

      {/* Flowing coral-red curved wave at the bottom */}
      <Image
        source={BOTTOM_WAVE}
        style={[
          styles.bottomWave,
          {
            width,
            height: waveHeight,
          },
        ]}
        resizeMode="stretch"
        pointerEvents="none"
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: CREAM,
    overflow: 'hidden',
  },
  topRightPeach: {
    position: 'absolute',
    top: -36,
    right: -44,
    borderRadius: 999,
    backgroundColor: SOFT_PEACH,
  },
  headerSection: {
    alignItems: 'center',
    paddingHorizontal: 28,
    zIndex: 2,
  },
  tagline: {
    marginTop: 18,
    fontSize: 18.5,
    lineHeight: 25,
    color: CHARCOAL,
    textAlign: 'center',
    fontWeight: '400',
    letterSpacing: -0.2,
  },
  burgerImage: {
    position: 'absolute',
    left: 0,
    zIndex: 1,
  },
  bottomWave: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    zIndex: 3,
  },
});
