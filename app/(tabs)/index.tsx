import { NoteList } from '@/components/notes/note-list';
import { useNotes } from '@/hooks/notes-context';
import { Link, useNavigation } from 'expo-router';
import React, { useLayoutEffect } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  const navigation = useNavigation();
  const { notes, loading } = useNotes();

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Link href="/create" asChild>
          <Pressable style={styles.newBtn}><Text style={styles.newBtnText}>Nueva</Text></Pressable>
        </Link>
      ),
    });
  }, [navigation]);

  if (loading) {
    return <View style={styles.center}><ActivityIndicator /></View>;
  }

  if (!notes.length) {
    return (
      <View style={[styles.center, { padding: 24, gap: 12 }] }>
        <Text style={{ fontSize: 18, fontWeight: '700' }}>Aún no hay notas</Text>
        <Link href="/create" asChild>
          <Pressable style={styles.newBtn}><Text style={styles.newBtnText}>Crear tu primera nota</Text></Pressable>
        </Link>
      </View>
    );
  }

  return <NoteList notes={notes} />;
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  newBtn: { backgroundColor: '#3b82f6', paddingHorizontal: 18, paddingVertical: 10, borderRadius: 10, shadowColor: '#3b82f6', shadowOpacity: 0.4, shadowRadius: 8, elevation: 5 },
  newBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
