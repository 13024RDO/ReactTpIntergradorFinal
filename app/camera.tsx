import { CameraView, useCameraPermissions } from 'expo-camera';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const router = useRouter();
  const { returnTo } = useLocalSearchParams<{ returnTo?: string }>();
  const cameraRef = useRef<CameraView>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!permission) return;
    if (!permission.granted) {
      requestPermission();
    }
  }, [permission, requestPermission]);

  const takePhoto = async () => {
    if (!cameraRef.current || busy) return;
    try {
      setBusy(true);
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.8 });
      if (photo?.uri) {
        const target = typeof returnTo === 'string' && returnTo.length ? returnTo : '/create';
        router.replace({ pathname: target as any, params: { photoUri: photo.uri } });
      }
    } catch (e) {
      Alert.alert('Error', 'No se pudo tomar la foto.');
    } finally {
      setBusy(false);
    }
  };

  if (!permission?.granted) {
    return (
      <View style={styles.center}>
        <Text>Se necesita permiso para la cámara.</Text>
        <Pressable onPress={requestPermission} style={styles.btn}><Text style={styles.btnText}>Conceder permiso</Text></Pressable>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: 'Cámara' }} />
      <View style={{ flex: 1, backgroundColor: '#000' }}>
        <CameraView style={{ flex: 1 }} ref={cameraRef} facing="back" />
        <View style={styles.captureBar}>
          <Pressable disabled={busy} onPress={() => router.back()} style={[styles.roundBtn, { backgroundColor: '#555' }]}>
            <Text style={{ color: '#fff' }}>Cancelar</Text>
          </Pressable>
          <Pressable disabled={busy} onPress={takePhoto} style={styles.shutter} />
          <View style={{ width: 80 }} />
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  btn: { backgroundColor: '#2563eb', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 10 },
  btnText: { color: '#fff', fontWeight: '700' },
  captureBar: { position: 'absolute', bottom: 24, left: 0, right: 0, alignItems: 'center', justifyContent: 'space-between', flexDirection: 'row', paddingHorizontal: 24 },
  roundBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 9999 },
  shutter: { width: 68, height: 68, borderRadius: 9999, backgroundColor: '#fff' },
});
