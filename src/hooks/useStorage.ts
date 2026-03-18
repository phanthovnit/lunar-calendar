"use client";

import { useState, useEffect, useCallback } from "react";
import { formatDateKey } from "@/lib/lunar";

export interface Note {
  content: string;
  createdAt: number;
  updatedAt?: number;
}

const STORAGE_KEY = "lich-am-notes";

interface NotesData {
  [dateKey: string]: Note;
}

export function useStorage() {
  const [notes, setNotes] = useState<NotesData>({});
  const [isLoaded, setIsLoaded] = useState(false);

  // Load notes from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setNotes(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Failed to load notes from localStorage:", error);
    }
    setIsLoaded(true);
  }, []);

  // Save notes to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
      } catch (error) {
        console.error("Failed to save notes to localStorage:", error);
      }
    }
  }, [notes, isLoaded]);

  const saveNote = useCallback((date: Date, content: string) => {
    const dateKey = formatDateKey(date);
    setNotes((prev) => ({
      ...prev,
      [dateKey]: {
        content,
        createdAt: prev[dateKey]?.createdAt || Date.now(),
        updatedAt: Date.now(),
      },
    }));
  }, []);

  const getNote = useCallback((date: Date): Note | null => {
    const dateKey = formatDateKey(date);
    return notes[dateKey] || null;
  }, [notes]);

  const deleteNote = useCallback((date: Date) => {
    const dateKey = formatDateKey(date);
    setNotes((prev) => {
      const newNotes = { ...prev };
      delete newNotes[dateKey];
      return newNotes;
    });
  }, []);

  const hasNote = useCallback((date: Date): boolean => {
    const dateKey = formatDateKey(date);
    return !!notes[dateKey];
  }, [notes]);

  return {
    notes,
    isLoaded,
    saveNote,
    getNote,
    deleteNote,
    hasNote,
  };
}
