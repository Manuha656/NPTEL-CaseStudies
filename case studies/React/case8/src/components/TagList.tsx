import React, { useMemo } from "react";
import type { Tag } from "../types";

interface TagListProps {
  tags: Tag[];
  filter: string;
}

const TagList: React.FC<TagListProps> = ({ tags, filter }) => {
  console.log("Rendering TagList");

  const filteredTags = useMemo(() => {
    console.log("Computing filtered tags...");
    return tags.filter((t) =>
      t.text.toLowerCase().includes(filter.toLowerCase())
    );
  }, [tags, filter]);

  return (
    <ul>
      {filteredTags.map((tag) => (
        <li key={tag.id}>{tag.text}</li>
      ))}
    </ul>
  );
};

export default React.memo(TagList);
