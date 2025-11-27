import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect } from 'react';

export default function NoteRedirect() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  useEffect(() => {
    if (id) {
      // Redirige a la ruta anidada dentro de (tabs) para que el tab bar permanezca visible
      // El casteo evita el error de tipos por el paréntesis en la ruta del grupo
      router.replace((`/(tabs)/note/${id}`) as any);
    }
  }, [id, router]);

  return null;
}
