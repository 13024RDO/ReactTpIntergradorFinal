import { NoteForm } from '@/components/notes/note-form';
import { useNotes } from '@/hooks/notes-context';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { Text, View } from 'react-native';

export default function EditNoteScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getById, update } = useNotes();
  const router = useRouter();

  const note = useMemo(() => (id ? getById(String(id)) : undefined), [id, getById]);

  if (!note) {
    return <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}><Text>Nota no encontrada</Text></View>;
  }

  return (
    <>
      <Stack.Screen options={{ title: 'Editar Nota' }} />
      <NoteForm
        returnTo={`/edit/${note.id}`}
        initial={{ title: note.title, description: note.description, imageUri: note.imageUri }}
        submitLabel="Guardar cambios"
        onSubmit={async (v) => {
          await update(note.id, {
            title: v.title,
            description: v.description,
            imageUri: v.imageUri!,
          });
          router.replace({ pathname: '/(tabs)/note/[id]', params: { id: note.id } });
        }}
      />
    </>
  );
}
