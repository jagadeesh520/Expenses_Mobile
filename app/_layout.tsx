import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
  <Stack.Screen name="(tabs)" />
  <Stack.Screen name="admin" />
  <Stack.Screen name="cashier" />
  <Stack.Screen name="worker" />
  <Stack.Screen name="manager" />
  <Stack.Screen name="hr" />
  <Stack.Screen name="chairperson" />
  <Stack.Screen name="treasurer" />
  <Stack.Screen name="coordinator" />
  <Stack.Screen name="lac_convener" />
  <Stack.Screen name="registrar" />
  <Stack.Screen name="regional_coordinator" />
</Stack>

      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
