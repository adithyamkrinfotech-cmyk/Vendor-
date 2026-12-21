import { useState } from 'react';
import LoginScreen from '../features/auth/screens/LoginScreen';
import VerifyOTPScreen from '../features/auth/screens/VerifyOTPScreen';
import WelcomeScreen from '../features/auth/screens/WelcomeScreen';
import { routeNames } from '../shared/constants/routeNames';

/**
 * Auth flow navigator (Welcome -> Login -> VerifyOTP).
 *
 * Integration note for RootNavigator.jsx:
 * - Currently implemented with local state because @react-navigation/native
 *   is not yet installed in package.json.
 * - When integrating into RootNavigator.jsx with React Navigation:
 *   1. Install @react-navigation/native and @react-navigation/native-stack.
 *   2. Replace local state with createNativeStackNavigator() using
 *      screenOptions={{ headerShown: false }} and routeNames.WELCOME / LOGIN / VERIFY_OTP.
 *   3. Wire AuthNavigator and SetupNavigator into RootNavigator.jsx.
 */
export default function AuthNavigator({
  initialRoute = routeNames.WELCOME,
  onStartRegistration,
  onAuthSuccess,
}) {
  const [currentRoute, setCurrentRoute] = useState(initialRoute);
  const [contact, setContact] = useState('');

  if (currentRoute === routeNames.LOGIN) {
    return (
      <LoginScreen
        initialIdentifier={contact}
        onRegister={onStartRegistration}
        onProceed={(value) => {
          setContact(value);
          setCurrentRoute(routeNames.VERIFY_OTP);
        }}
      />
    );
  }

  if (currentRoute === routeNames.VERIFY_OTP) {
    return (
      <VerifyOTPScreen
        phoneNumber={contact}
        submitLabel="Login"
        onEditPhone={() => setCurrentRoute(routeNames.LOGIN)}
        onVerifySuccess={(otpCode) => onAuthSuccess?.({ contact, otpCode })}
      />
    );
  }

  return (
    <WelcomeScreen
      onGetStarted={() => setCurrentRoute(routeNames.LOGIN)}
      onSignUp={onStartRegistration}
    />
  );
}
