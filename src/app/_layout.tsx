import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { useEffect } from 'react';
import { AppState, useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { appLog } from '@/services/app-log';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    appLog('app open', { colorScheme });
    const sub = AppState.addEventListener('change', (state) => {
      appLog('app state', { state });
    });
    return () => sub.remove();
  }, [colorScheme]);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <Stack screenOptions={{ headerShown: false }} />
    </ThemeProvider>
  );
}
