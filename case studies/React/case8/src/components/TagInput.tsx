import React from "react";

interface TagInputProps {
  onAddTag: (text: string) => void;
}

const TagInput: React.FC<TagInputProps> = ({ onAddTag }) => {
  console.log("Rendering TagInput");

  return (
    <input
      placeholder="Add a tag..."
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          onAddTag((e.target as HTMLInputElement).value);
          (e.target as HTMLInputElement).value = "";
        }
      }}
    />
  );
};

export default React.memo(TagInput);
