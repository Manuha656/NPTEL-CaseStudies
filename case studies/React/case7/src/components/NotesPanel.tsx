import { useNoteStore } from "../store/noteStore";

export default function NotesPanel() {
  const notes = useNoteStore((s) => s.notes);
  const addNote = useNoteStore((s) => s.addNote);
  const deleteNote = useNoteStore((s) => s.deleteNote);

  return (
    <div>
      <h3>Notes</h3>

      <button
        onClick={() =>
          addNote({ id: Date.now().toString(), text: "New Note" })
        }
      >
        Add Note
      </button>

      <ul>
        {notes.map((n) => (
          <li key={n.id}>
            {n.text}
            <button onClick={() => deleteNote(n.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
