import { NoteForm } from '@/components/notes/note-form';
import { useNotes } from '@/hooks/notes-context';
import { Stack, useRouter } from 'expo-router';
import React from 'react';

export default function CreateScreen() {
  const router = useRouter();
  const { create } = useNotes();

  return (
    <>
      <Stack.Screen options={{ title: 'Nueva Nota' }} />
      <NoteForm
        returnTo="/create"
        onSubmit={async (v) => {
          const note = await create({
            title: v.title,
            description: v.description,
            imageUri: v.imageUri!,
          });
          router.replace({ pathname: '/(tabs)/note/[id]', params: { id: note.id } });
        }}
        submitLabel="Guardar"
      />
    </>
  );
}
