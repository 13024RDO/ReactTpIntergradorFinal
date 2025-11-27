import { Colors } from '@/constants/theme';
import { useNotes } from '@/hooks/notes-context';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { MaterialIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function NoteDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getById, remove } = useNotes();
  const router = useRouter();

  const note = useMemo(() => (id ? getById(String(id)) : undefined), [id, getById]);

  if (!note) {
    return (
      <View style={styles.center}><Text>Nota no encontrada</Text></View>
    );
  }

  const confirmDelete = () => {
    Alert.alert('Eliminar', '¿Deseas eliminar esta nota?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar', style: 'destructive', onPress: async () => {
          await remove(note.id);
          router.replace('/');
        }
      }
    ]);
  };

  const colorScheme = useColorScheme();
  const iconColor = Colors[colorScheme === 'dark' ? 'light' : 'dark'].tint;

  return (
    <>
      <Stack.Screen options={{
        title: note.title || 'Detalle',
        headerLeft: () => (
          <Pressable onPress={() => router.back()} style={{ paddingHorizontal: 12 }}>
            <MaterialIcons name="arrow-back" size={22} color={iconColor} />
          </Pressable>
        ),
        headerRight: () => (
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <Pressable onPress={() => router.push({ pathname: '/(tabs)/edit/[id]', params: { id: note.id } })} style={styles.headerBtnIcon}>
              <MaterialIcons name="edit" size={18} color={iconColor} />
            </Pressable>
            <Pressable onPress={confirmDelete} style={[styles.headerBtnIcon, { backgroundColor: '#ef4444' }]}>
              <MaterialIcons name="delete" size={18} color="#fff" />
            </Pressable>
          </View>
        )
      }} />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.imageBox}>
          <Image source={{ uri: note.imageUri }} style={styles.image} contentFit="cover" />
        </View>
        <Text style={styles.title}>{note.title}</Text>
        <Text style={styles.date}>Actualizado: {new Date(note.updatedAt).toLocaleString()}</Text>
        <Text style={styles.desc}>{note.description || 'Sin descripción'}</Text>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: { padding: 18, gap: 16, paddingBottom: 40 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  imageBox: { width: '100%', aspectRatio: 1.5, borderRadius: 16, overflow: 'hidden', backgroundColor: '#e5e7eb', borderWidth: 1, borderColor: '#d1d5db' },
  image: { width: '100%', height: '100%' },
  title: { fontSize: 24, fontWeight: '700', marginTop: 10, color: '#111827', letterSpacing: 0.5 },
  date: { color: '#9ca3af', fontSize: 13, marginTop: 4 },
  desc: { marginTop: 12, lineHeight: 22, color: '#374151', fontSize: 15 },
  headerBtn: { backgroundColor: '#334155', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
  headerBtnText: { color: '#fff', fontWeight: '700' },
  destructive: { backgroundColor: '#b91c1c' },
  headerBtnIcon: { backgroundColor: '#f3f4f6', padding: 8, borderRadius: 10, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: '#e5e7eb' },
});
