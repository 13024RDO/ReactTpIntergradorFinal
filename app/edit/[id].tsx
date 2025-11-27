import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';

export default function EditRedirect() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  React.useEffect(() => {
    if (id) {
      router.replace((`/(tabs)/edit/${id}`) as any);
    }
  }, [id, router]);

  return null;
}

