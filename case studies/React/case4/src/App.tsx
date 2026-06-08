import { ThemeProvider } from "./context/ThemeContext";
import ThemeSwitcher from "./components/ThemeSwitcher";
import TaskList from "./components/TaskList";
import NotificationList from "./components/NotificationList";
import useTaskStore from "./store/taskStore";
import useNotificationStore from "./store/notificationStore";

export default function App() {
  const addTask = useTaskStore((state) => state.addTask);
  const addNotification = useNotificationStore(
    (state) => state.addNotification
  );

  return (
    <ThemeProvider>
      <div>
        <h1>Context + Zustand Demo</h1>

        <ThemeSwitcher />

        <hr />

        <h2>Tasks</h2>
        <button onClick={() => addTask("Learn Zustand")}>
          Add Task
        </button>
        <TaskList />

        <hr />

        <h2>Notifications</h2>
        <button
          onClick={() =>
            addNotification("Server is live!", "success")
          }
        >
          Add Success Notification
        </button>

        <button
          onClick={() =>
            addNotification("API failed!", "error")
          }
        >
          Add Error Notification
        </button>

        <NotificationList />
      </div>
    </ThemeProvider>
  );
}
