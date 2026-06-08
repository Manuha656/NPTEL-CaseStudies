export interface Collaborator {
  id: string;
  name: string;
}

export async function fetchCollaborators(): Promise<Collaborator[]> {
  return new Promise((resolve) =>
    setTimeout(
      () =>
        resolve([
          { id: "c1", name: "Alice" },
          { id: "c2", name: "Bob" },
        ]),
      1000
    )
  );
}
