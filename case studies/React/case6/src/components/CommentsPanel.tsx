import { useDesignHubStore } from "../store";

interface Props {
  fileId: string;
}

export default function CommentsPanel({ fileId }: Props) {
  const comments = useDesignHubStore((s) => s.comments);

  const addComment = useDesignHubStore((s) => s.addComment);

  const fileComments = comments.filter(
    (c) => c.fileId === fileId
  );

  return (
    <div>
      <ul>
        {fileComments.map((c) => (
          <li key={c.id}>
            {c.author}: {c.text}
          </li>
        ))}
      </ul>

      <button
        onClick={() =>
          addComment({
            id: Date.now().toString(),
            fileId,
            author: "Alex",
            text: "Hello!",
          })
        }
      >
        Add Comment
      </button>
    </div>
  );
}
