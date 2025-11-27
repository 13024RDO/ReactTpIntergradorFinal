import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { ImagePickerButtons } from './image-picker-buttons';

export type NoteFormValue = {
  title: string;
  description: string;
  imageUri: string | undefined;
};

export function NoteForm({
  initial,
  onSubmit,
  submitLabel,
  returnTo,
}: {
  initial?: Partial<NoteFormValue>;
  onSubmit: (v: NoteFormValue) => Promise<void> | void;
  submitLabel?: string;
  returnTo: string;
}) {
  const params = useLocalSearchParams<{ photoUri?: string }>();
  const router = useRouter();
  const [value, setValue] = useState<NoteFormValue>({
    title: initial?.title ?? '',
    description: initial?.description ?? '',
    imageUri: initial?.imageUri,
  });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (params.photoUri && typeof params.photoUri === 'string') {
      setValue((v) => ({ ...v, imageUri: params.photoUri }));
      // Limpiar param visualmente
      router.setParams({ photoUri: undefined as any });
    }
  }, [params.photoUri, router]);

  const handleSubmit = async () => {
    if (!value.imageUri) {
      Alert.alert('Imagen requerida', 'Debes seleccionar o capturar una imagen.');
      return;
    }
    setBusy(true);
    try {
      await onSubmit({
        title: value.title.trim(),
        description: value.description.trim(),
        imageUri: value.imageUri,
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.previewBox}>
        {value.imageUri ? (
          <Image source={{ uri: value.imageUri }} style={styles.preview} contentFit="cover" />
        ) : (
          <View style={styles.placeholder}><Text style={{ color: '#666' }}>Sin imagen</Text></View>
        )}
      </View>
      <ImagePickerButtons
        value={value.imageUri}
        returnTo={returnTo}
        onChange={(uri) => setValue((v) => ({ ...v, imageUri: uri }))}
      />

      <View style={styles.field}>
        <Text style={styles.label}>Título</Text>
        <TextInput
          placeholder="Ingresa un título"
          value={value.title}
          onChangeText={(t) => setValue((v) => ({ ...v, title: t }))}
          style={styles.input}
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Descripción</Text>
        <TextInput
          placeholder="Escribe una descripción"
          value={value.description}
          onChangeText={(t) => setValue((v) => ({ ...v, description: t }))}
          style={[styles.input, styles.multiline]}
          multiline
          numberOfLines={5}
        />
      </View>

      <Pressable disabled={busy} onPress={handleSubmit} style={[styles.submit, busy && { opacity: 0.7 }]}>
        <Text style={styles.submitText}>{submitLabel ?? 'Guardar'}</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 18, gap: 18, paddingBottom: 40 },
  previewBox: { width: '100%', aspectRatio: 1.5, backgroundColor: '#f3f4f6', borderRadius: 16, overflow: 'hidden', borderWidth: 2, borderColor: '#e5e7eb' },
  preview: { width: '100%', height: '100%' },
  placeholder: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  field: { gap: 8 },
  label: { fontWeight: '700', fontSize: 15, color: '#111827', letterSpacing: 0.5 },
  input: { backgroundColor: '#f9fafb', color: '#111827', padding: 14, borderRadius: 12, borderWidth: 1.5, borderColor: '#e5e7eb', fontSize: 15 },
  multiline: { minHeight: 120, textAlignVertical: 'top' },
  submit: { backgroundColor: '#10b981', padding: 16, borderRadius: 12, alignItems: 'center', shadowColor: '#10b981', shadowOpacity: 0.4, shadowRadius: 8, elevation: 5, marginTop: 8 },
  submitText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
