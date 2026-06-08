import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";
import type { StateCreator, StoreApi } from "zustand";

interface Note {
  id: string;
  text: string;
}

interface HistoryEntry {
  noteId: string;
  action: string;
  timestamp: number;
}

interface NoteStore {
  notes: Note[];
  history: HistoryEntry[];

  addNote: (note: Note) => void;
  updateNote: (id: string, text: string) => void;
  deleteNote: (id: string) => void;

  addHistoryEntry: (entry: HistoryEntry) => void;
  clearHistory: () => void;
}

const logMiddleware =
  <T>(config: StateCreator<T>) =>
  (set: StoreApi<T>["setState"], get: StoreApi<T>["getState"], api: StoreApi<T>) =>
    config(
      (args) => {
        console.log("Before:", get());
        set(args);
        console.log("After:", get());
      },
      get,
      api
    );

export const useNoteStore = create<NoteStore>()(
  devtools(
    immer(
      logMiddleware<NoteStore>((set) => ({
        notes: [],
        history: [],

        addNote: (note) =>
          set((state) => {
            state.notes.push(note);
            state.history.push({
              noteId: note.id,
              action: "add",
              timestamp: Date.now(),
            });
            return state; // ✅ IMPORTANT
          }),

        updateNote: (id, text) =>
          set((state) => {
            const note = state.notes.find((n) => n.id === id);
            if (note) {
              note.text = text;
              state.history.push({
                noteId: id,
                action: "update",
                timestamp: Date.now(),
              });
            }
            return state; // ✅ IMPORTANT
          }),

        deleteNote: (id) =>
          set((state) => {
            state.notes = state.notes.filter((n) => n.id !== id);
            state.history.push({
              noteId: id,
              action: "delete",
              timestamp: Date.now(),
            });
            return state; // ✅ IMPORTANT
          }),

        addHistoryEntry: (entry) =>
          set((state) => {
            state.history.push(entry);
            return state; // ✅ IMPORTANT
          }),

        clearHistory: () =>
          set((state) => {
            state.history = [];
            return state; // ✅ IMPORTANT
          }),
      }))
    )
  )
);
