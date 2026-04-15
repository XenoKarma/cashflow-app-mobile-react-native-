import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { AuthProvider, useAuthContext } from '../src/context/AuthContext';
import { LoadingSpinner } from '../src/components/ui';

function RootLayoutNav() {
  const { isLoading, isAuthenticated } = useAuthContext();

  if (isLoading) {
    return <LoadingSpinner fullScreen message="Loading..." />;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      {!isAuthenticated && (
        <>
          <Stack.Screen name="(auth)/login" />
          <Stack.Screen name="(auth)/register" />
        </>
      )}
      {isAuthenticated && (
        <Stack.Screen name="(tabs)" />
      )}
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootLayoutNav />
    </AuthProvider>
  );
}