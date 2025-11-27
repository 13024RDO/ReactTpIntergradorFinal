import { PhotoNote } from '@/hooks/notes-context';
import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { NoteCard } from './note-card';

export function NoteList({ notes }: { notes: PhotoNote[] }) {
  return (
    <FlatList
      contentContainerStyle={styles.container}
      data={notes}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.item}><NoteCard note={item} /></View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: { padding: 18, gap: 14, paddingBottom: 40 },
  item: {},
});
