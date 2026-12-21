import { Image, StyleSheet } from 'react-native';

const CLOCHE_LOGO = require('./splash_cloche_logo.png');

/**
 * Coral-red food serving cloche logo with trailing speed lines,
 * matching Screen 1 of the vendor onboarding reference.
 */
export default function SplashClocheLogo({ scale = 1 }) {
  return (
    <Image
      source={CLOCHE_LOGO}
      style={[
        styles.logo,
        {
          width: 176 * scale,
          height: 112 * scale,
        },
      ]}
      resizeMode="contain"
      accessibilityLabel="Vendor App Logo"
    />
  );
}

const styles = StyleSheet.create({
  logo: {
    alignSelf: 'center',
  },
});
