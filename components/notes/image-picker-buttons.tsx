import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { Alert, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

export function ImagePickerButtons({
  value,
  onChange,
  returnTo,
}: {
  value?: string;
  onChange: (uri: string) => void;
  returnTo: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  const openCamera = useCallback(async () => {
    // Usamos pantalla dedicada de expo-camera por requisito
    router.push({ pathname: '/camera', params: { returnTo } });
  }, [router, returnTo]);

  const pickFromGallery = useCallback(async () => {
    try {
      setBusy(true);
      const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!perm.granted) {
        Alert.alert('Permiso requerido', 'Se requiere acceso a la galería.');
        return;
      }
      // SDK reciente requiere array de mediaTypes en minúsculas
      // Accepta: 'images', 'videos', 'livePhotos'. Solo necesitamos imágenes.
      const result = await ImagePicker.launchImageLibraryAsync({
        allowsEditing: true,
        quality: 0.8,
        mediaTypes: ['images'] as any, // casteo para evitar desajuste de tipos si TS aún espera enum antiguo
      });
      if (!result.canceled && result.assets?.[0]?.uri) {
        onChange(result.assets[0].uri);
      }
    } finally {
      setBusy(false);
    }
  }, [onChange]);

  // Soporte web: si la cámara nativa no aplica, sugerimos galería
  const canUseNativeCamera = Platform.OS !== 'web';

  return (
    <View style={styles.row}>
      <Pressable disabled={busy} onPress={pickFromGallery} style={[styles.btn, styles.secondary]}>
        <Text style={styles.btnText}>Galería</Text>
      </Pressable>
      <Pressable
        disabled={busy}
        onPress={canUseNativeCamera ? openCamera : pickFromGallery}
        style={[styles.btn, styles.primary]}
      >
        <Text style={styles.btnText}>Abrir Cámara</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12 },
  btn: { paddingVertical: 12, paddingHorizontal: 16, borderRadius: 12, flex: 1, alignItems: 'center' },
  primary: { backgroundColor: '#3b82f6', shadowColor: '#3b82f6', shadowOpacity: 0.4, shadowRadius: 8, elevation: 4 },
  secondary: { backgroundColor: '#8b5cf6', shadowColor: '#8b5cf6', shadowOpacity: 0.4, shadowRadius: 8, elevation: 4 },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
