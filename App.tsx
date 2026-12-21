import { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AuthNavigator from './src/navigation/AuthNavigator';
import SetupNavigator from './src/navigation/SetupNavigator';
import { routeNames } from './src/shared/constants/routeNames';

function App() {
  const [flow, setFlow] = useState('auth');

  return (
    <SafeAreaProvider>
      {flow === 'auth' ? (
        <AuthNavigator
          initialRoute={routeNames.WELCOME}
          onStartRegistration={() => setFlow('setup')}
        />
      ) : (
        <SetupNavigator
          onExitToAuth={() => setFlow('auth')}
          onFinishSetup={() => setFlow('auth')}
        />
      )}
    </SafeAreaProvider>
  );
}

export default App;
