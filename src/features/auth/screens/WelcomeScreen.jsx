import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Animated,
  ScrollView,
  StatusBar,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import OnboardingSlideView from '../components/OnboardingSlideView';
import SplashScreenView from '../components/SplashScreenView';
import WelcomeStartView from '../components/WelcomeStartView';

const CREAM = '#FFF8F0';
const SPLASH_DURATION_MS = 2200;

const DELIVERY_IMAGE = require('../components/onboarding_delivery.jpg');
const CHEF_IMAGE = require('../components/onboarding_chef.jpg');

/**
 * Splash & Onboarding Flow (Screens 1-4).
 *
 * Screen 1 (Splash) auto-transitions to Screen 2 after a short delay.
 * Screens 2, 3, and 4 are navigable via horizontal swipe, tap, or pagination dots.
 *
 * Navigation coordination:
 * - Once @react-navigation/native and AuthNavigator/SetupNavigator are wired,
 *   `navigation.navigate('Login')` and `navigation.navigate('RestaurantSetup')`
 *   will handle Get Started and Sign Up respectively.
 */
export default function WelcomeScreen({ navigation, onGetStarted, onSignUp }) {
  const { width } = useWindowDimensions();
  const [showSplash, setShowSplash] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);

  const scrollViewRef = useRef(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const transitionToOnboarding = useCallback(() => {
    setShowSplash(false);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  useEffect(() => {
    if (!showSplash) {
      return undefined;
    }

    const timer = setTimeout(transitionToOnboarding, SPLASH_DURATION_MS);
    return () => clearTimeout(timer);
  }, [showSplash, transitionToOnboarding]);

  const goToPage = useCallback(
    (pageIndex) => {
      setCurrentPage(pageIndex);
      scrollViewRef.current?.scrollTo({
        x: pageIndex * width,
        animated: true,
      });
    },
    [width],
  );

  const handleMomentumScrollEnd = useCallback(
    (event) => {
      if (width <= 0) {
        return;
      }
      const nextPage = Math.round(event.nativeEvent.contentOffset.x / width);
      setCurrentPage(nextPage);
    },
    [width],
  );

  const handleGetStarted = useCallback(() => {
    if (onGetStarted) {
      onGetStarted();
      return;
    }
    // Coordination point: AuthNavigator 'Login' route
    navigation?.navigate?.('Login');
  }, [navigation, onGetStarted]);

  const handleSignUp = useCallback(() => {
    if (onSignUp) {
      onSignUp();
      return;
    }
    // Coordination point: SetupNavigator 'RestaurantSetup' or AuthNavigator sign-up route
    navigation?.navigate?.('RestaurantSetup');
  }, [navigation, onSignUp]);

  return (
    <View style={styles.root}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={CREAM}
        translucent={false}
      />

      {showSplash ? (
        <SplashScreenView onContinue={transitionToOnboarding} />
      ) : (
        <Animated.View style={[styles.root, { opacity: fadeAnim }]}>
          <ScrollView
            ref={scrollViewRef}
            horizontal
            pagingEnabled
            bounces={false}
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={handleMomentumScrollEnd}
            scrollEventThrottle={16}
          >
            <OnboardingSlideView
              title={'More Orders,\nLess Hassle'}
              subtitle={
                'Manage your menu, Track orders,\nand get Paid - All in one place'
              }
              imageSource={DELIVERY_IMAGE}
              imageAspectRatio={648 / 394}
              fullWidthImage
              activeIndex={currentPage === 0 ? 0 : 1}
              onSelectPage={goToPage}
              onNext={() => goToPage(1)}
            />

            <OnboardingSlideView
              title={'Grow your\nRestaurant'}
              subtitle={
                'Reach more customers, manage\norders, and increase your revenue'
              }
              imageSource={CHEF_IMAGE}
              imageAspectRatio={570 / 548}
              activeIndex={1}
              onSelectPage={goToPage}
              onNext={() => goToPage(2)}
            />

            <WelcomeStartView
              onGetStarted={handleGetStarted}
              onSignUp={handleSignUp}
            />
          </ScrollView>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: CREAM,
  },
});
