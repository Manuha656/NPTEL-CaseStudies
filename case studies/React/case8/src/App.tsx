import { useState, useCallback, useMemo } from "react";
import TagList from "./components/TagList";
import TagInput from "./components/TagInput";
import UnrelatedCounter from "./components/UnrelatedCounter";
import type { Tag } from "./types";

export default function App() {
  const [tags, setTags] = useState<Tag[]>([
    { id: "1", text: "React" },
    { id: "2", text: "TypeScript" },
    { id: "3", text: "Zustand" },
  ]);

  const [filter, setFilter] = useState("");

  const addTag = useCallback((text: string) => {
    if (!text.trim()) return;

    setTags((prev) => [
      ...prev,
      { id: Date.now().toString(), text },
    ]);
  }, []);

  const stableTags = useMemo(() => tags, [tags]);

  console.log("Rendering App");

  return (
    <div>
      <h1>Tag Manager (Memoization Demo)</h1>

      <TagInput onAddTag={addTag} />

      <input
        placeholder="Filter tags..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      <TagList tags={stableTags} filter={filter} />

      <hr />

      <UnrelatedCounter />
    </div>
  );
}
