import { create } from "zustand";

interface Collaborator {
  id: string;
  name: string;
}

interface CollaboratorStore {
  collaborators: Collaborator[];
  setCollaborators: (c: Collaborator[]) => void;
}

export const useCollaboratorsStore = create<CollaboratorStore>((set) => ({
  collaborators: [],
  setCollaborators: (collaborators) => set({ collaborators }),
}));
