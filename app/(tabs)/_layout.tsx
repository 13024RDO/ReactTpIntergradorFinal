import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      // Usamos una función para screenOptions y así podemos ocultar la pestaña "explore"
      screenOptions={({ route }) => ({
        // Invertimos los colores: si el sistema está en 'dark', usamos el tema 'light' y viceversa
        tabBarActiveTintColor: Colors[colorScheme === 'dark' ? 'light' : 'dark'].tint,
        headerShown: false,
        // Mostrar únicamente la pestaña `index` (Notas) en el tab bar.
        tabBarButton: route.name === 'index' ? HapticTab : () => null,
        // Centrar el icono cuando solo hay una pestaña visible
        tabBarStyle: { height: 64, justifyContent: 'center', alignItems: 'center' },
        tabBarShowLabel: false,
      })}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Notas',
          headerShown: true,
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      {/* Removed 'explore' tab as requested */}
    </Tabs>
  );
}
