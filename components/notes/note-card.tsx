import { Colors } from '@/constants/theme';
import { PhotoNote, useNotes } from '@/hooks/notes-context';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { MaterialIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Link, useRouter } from 'expo-router';
import React from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

export function NoteCard({ note }: { note: PhotoNote }) {
  const router = useRouter();
  const { remove } = useNotes();

  const onDelete = () => {
    Alert.alert('Eliminar', '¿Deseas eliminar esta nota?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: async () => {
          await remove(note.id);
        },
      },
    ]);
  };

  const onEdit = () => {
    router.push({ pathname: '/(tabs)/edit/[id]', params: { id: note.id } });
  };

  const colorScheme = useColorScheme();
  const iconColor = Colors[colorScheme === 'dark' ? 'light' : 'dark'].tint;

  return (
    <View style={styles.card}>
      <Link href={{ pathname: '/(tabs)/note/[id]', params: { id: note.id } }} asChild>
        <Pressable style={styles.left}>
          <Image source={{ uri: note.imageUri }} style={styles.thumb} contentFit="cover" />
          <View style={styles.meta}>
            <Text numberOfLines={1} style={styles.title}>{note.title || 'Sin título'}</Text>
            <Text numberOfLines={1} style={styles.date}>{new Date(note.updatedAt).toLocaleString()}</Text>
          </View>
        </Pressable>
      </Link>

      <View style={styles.actions}>
        <Pressable onPress={onEdit} style={({ pressed }) => [styles.iconBtn, pressed && styles.iconBtnActive]}>
          <MaterialIcons name="edit" size={20} color={iconColor} />
        </Pressable>
        <Pressable onPress={onDelete} style={({ pressed }) => [styles.iconBtn, styles.deleteBtn, pressed && styles.iconBtnActive]}>
          <MaterialIcons name="delete" size={20} color="#fff" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 14,
    padding: 14,
    borderRadius: 16,
    backgroundColor: '#ffffff',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#e5e7eb',
    shadowColor: '#1f2937',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  left: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  thumb: { width: 70, height: 70, borderRadius: 12, backgroundColor: '#e5e7eb' },
  meta: { flex: 1, marginLeft: 14 },
  title: { fontWeight: '700', fontSize: 16, color: '#111827', letterSpacing: 0.5 },
  date: { color: '#9ca3af', marginTop: 6, fontSize: 13 },
  actions: { flexDirection: 'row', gap: 10, marginLeft: 8 },
  iconBtn: { width: 40, height: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: '#f3f4f6', borderWidth: 1.5, borderColor: '#e5e7eb' },
  iconBtnActive: { opacity: 0.8, backgroundColor: '#eff6ff', borderColor: '#3b82f6' },
  deleteBtn: { backgroundColor: '#fee2e2', borderColor: '#fecaca' },
});
