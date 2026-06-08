import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchCollaborators } from "../api/collaborators";
import { useCollaboratorsStore } from "../store/collaboratorsStore";

export default function CollaboratorsList() {
  const collaborators = useCollaboratorsStore((s) => s.collaborators);
  const setCollaborators = useCollaboratorsStore(
    (s) => s.setCollaborators
  );

  const { data, isLoading } = useQuery({
    queryKey: ["collaborators"],
    queryFn: fetchCollaborators,
  });

  // Sync React Query → Zustand (correct pattern)
  useEffect(() => {
    if (data) {
      setCollaborators(data);
    }
  }, [data, setCollaborators]);

  if (isLoading) return <div>Loading collaborators...</div>;

  return (
    <ul>
      {collaborators.map((c) => (
        <li key={c.id}>{c.name}</li>
      ))}
    </ul>
  );
}
