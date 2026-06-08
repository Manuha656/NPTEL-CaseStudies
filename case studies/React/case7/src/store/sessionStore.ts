import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { devtools } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

interface SessionState {
  userId: string | null;
  token: string | null;
  expiresAt: number | null;
  role: "admin" | "user";

  login: (userId: string, token: string, expiresAt: number) => void;
  logout: () => void;
}

type PersistedSession = {
  userId: string | null;
  token: string | null;
  role?: "admin" | "user"; // may not exist in old versions
};

export const useSessionStore = create<SessionState>()(
  devtools(
    persist(
      immer((set) => ({
        userId: null,
        token: null,
        expiresAt: null,
        role: "user",

        login: (userId, token, expiresAt) =>
          set((state) => {
            state.userId = userId;
            state.token = token;
            state.expiresAt = expiresAt;
          }),

        logout: () =>
          set((state) => {
            state.userId = null;
            state.token = null;
            state.expiresAt = null;
            state.role = "user";
          }),
      })),
      {
        name: "collabnotes-session",
        storage: createJSONStorage(() => localStorage),

        // Persist ONLY userId and token
        partialize: (state) => ({
          userId: state.userId,
          token: state.token,
        }),

        version: 2,

        migrate: (persistedState: unknown, version: number) => {
        const persisted = persistedState as PersistedSession;

        if (version < 2) {
            return {
            ...persisted,
            role: "user", // new field in v2
            };
        }

        return persisted as SessionState;
        },
      }
    )
  )
);
