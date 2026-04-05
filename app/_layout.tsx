import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { PhoneFrame } from '@/components/phone-frame';
import { ShoppingListsProvider } from '@/context/shopping-lists-context';
import { Colors, CTA_BACKGROUND } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const scheme = colorScheme === 'dark' ? 'dark' : 'light';
  const palette = Colors[scheme];
  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;

  const navigationTheme = {
    ...base,
    colors: {
      ...base.colors,
      background: palette.background,
      card: palette.background,
      text: palette.text,
      border: palette.icon,
      primary: CTA_BACKGROUND,
    },
  };

  return (
    <ThemeProvider value={navigationTheme}>
      <ShoppingListsProvider>
        <PhoneFrame>
          <Stack
            screenOptions={{
              contentStyle: { backgroundColor: palette.background },
              headerStyle: {
                backgroundColor: palette.background,
              },
              headerTintColor: CTA_BACKGROUND,
              headerTitleStyle: { color: palette.text, fontWeight: '600' },
              headerShadowVisible: false,
            }}>
            <Stack.Screen name="index" options={{ headerShown: false, title: 'Inicio' }} />
            <Stack.Screen name="crear-lista" options={{ title: 'Crear lista' }} />
            <Stack.Screen name="listas" options={{ title: 'Mis listas' }} />
            <Stack.Screen name="lista/[id]" options={{ title: 'Lista de compras' }} />
            <Stack.Screen name="agregar-productos/[id]" options={{ title: 'Agregar productos' }} />
            <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal · conceptos' }} />
          </Stack>
        </PhoneFrame>
        <StatusBar style="auto" />
      </ShoppingListsProvider>
    </ThemeProvider>
  );
}
