import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider }    from 'react-native-safe-area-context';
import AppNavigator            from './src/navigation/AppNavigator';
import LoadingSpinner          from './src/components/LoadingSpinner';
import useAuthStore            from './src/store/useAuthStore';

export default function App() {
  const hasHydrated = useAuthStore((s) => s._hasHydrated);

  if (!hasHydrated) {
    // Show splash while AsyncStorage rehydrates the auth state
    return <LoadingSpinner fullScreen message="Loading…" />;
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
