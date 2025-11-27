import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export type PhotoNote = {
  id: string;
  title: string;
  description: string;
  imageUri: string;
  createdAt: string; // ISO
  updatedAt: string; // ISO
};

type NotesContextType = {
  notes: PhotoNote[];
  loading: boolean;
  getById: (id: string) => PhotoNote | undefined;
  create: (note: Omit<PhotoNote, 'id' | 'createdAt' | 'updatedAt'>) => Promise<PhotoNote>;
  update: (id: string, updates: Partial<Omit<PhotoNote, 'id' | 'createdAt'>>) => Promise<void>;
  remove: (id: string) => Promise<void>;
  reload: () => Promise<void>;
};

const NotesContext = createContext<NotesContextType | undefined>(undefined);

const STORAGE_KEY = '@photoNotes';

function genId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function NotesProvider({ children }: { children: React.ReactNode }) {
  const [notes, setNotes] = useState<PhotoNote[]>([]);
  const [loading, setLoading] = useState(true);

  const persist = useCallback(async (next: PhotoNote[]) => {
    setNotes(next);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {
      // no-op
    }
  }, []);

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: PhotoNote[] = JSON.parse(raw);
        setNotes(parsed);
      } else {
        setNotes([]);
      }
    } catch (e) {
      setNotes([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const getById = useCallback(
    (id: string) => notes.find((n) => n.id === id),
    [notes]
  );

  const create = useCallback<NotesContextType['create']>(
    async ({ title, description, imageUri }) => {
      const now = new Date().toISOString();
      const newNote: PhotoNote = {
        id: genId(),
        title: title?.trim() || 'Sin título',
        description: description?.trim() || '',
        imageUri,
        createdAt: now,
        updatedAt: now,
      };
      await persist([newNote, ...notes]);
      return newNote;
    },
    [notes, persist]
  );

  const update = useCallback<NotesContextType['update']>(
    async (id, updates) => {
      const now = new Date().toISOString();
      const next = notes.map((n) =>
        n.id === id ? { ...n, ...updates, updatedAt: now } : n
      );
      await persist(next);
    },
    [notes, persist]
  );

  const remove = useCallback<NotesContextType['remove']>(
    async (id) => {
      const next = notes.filter((n) => n.id !== id);
      await persist(next);
    },
    [notes, persist]
  );

  const value = useMemo(
    () => ({ notes, loading, getById, create, update, remove, reload }),
    [notes, loading, getById, create, update, remove, reload]
  );

  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>;
}

export function useNotes() {
  const ctx = useContext(NotesContext);
  if (!ctx) throw new Error('useNotes debe usarse dentro de NotesProvider');
  return ctx;
}
