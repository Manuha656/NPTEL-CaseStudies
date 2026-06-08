import PreferencesPanel from "./components/PreferencesPanel";
import NotesPanel from "./components/NotesPanel";
import SessionPanel from "./components/SessionPanel";
import CollaboratorsList from "./components/CollaboratorsList";

export default function App() {
  return (
    <div>
      <h1>CollabNotes Dashboard</h1>

      <SessionPanel />
      <PreferencesPanel />
      <NotesPanel />
      <CollaboratorsList />
    </div>
  );
}
