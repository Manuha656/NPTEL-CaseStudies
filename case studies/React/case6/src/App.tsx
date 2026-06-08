import UserProfile from "./components/UserProfile";
import FileList from "./components/FileList";
import CommentsPanel from "./components/CommentsPanel";
import NotificationsPanel from "./components/NotificationsPanel";
import { useDesignHubStore } from "./store";

export default function App() {
  const addNotification = useDesignHubStore(
    (s) => s.addNotification
  );

  return (
    <div>
      <h1>DesignHub</h1>

      <UserProfile />
      <FileList />

      <h2>Comments for File 1</h2>
      <CommentsPanel fileId="file-1" />

      <h2>Notifications</h2>
      <button
        onClick={() =>
          addNotification({
            id: Date.now().toString(),
            message: "New comment added!",
            read: false,
          })
        }
      >
        Add Notification
      </button>

      <NotificationsPanel />
    </div>
  );
}
