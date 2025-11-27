import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { NotesProvider } from '@/hooks/notes-context';
import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  // Invertimos el ThemeProvider: si el sistema está en 'dark' usamos el tema claro y viceversa.
  // Esto aplica a navegaciones y componentes que consumen el tema de react-navigation.
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DefaultTheme : DarkTheme}>
      <NotesProvider>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="create" options={{ title: 'Nueva Nota' }} />
            <Stack.Screen name="camera" options={{ title: 'Cámara' }} />
        </Stack>
        <StatusBar style="auto" />
      </NotesProvider>
    </ThemeProvider>
  );
}
