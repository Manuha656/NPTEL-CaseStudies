import { useDesignHubStore } from "../store";

export default function NotificationsPanel() {
  const notifications = useDesignHubStore((s) => s.notifications);

  const markAsRead = useDesignHubStore((s) => s.markAsRead);
  const clearNotifications = useDesignHubStore(
    (s) => s.clearNotifications
  );

  const unreadNotifications = notifications.filter(
    (n) => !n.read
  );

  return (
    <div>
      <h3>Unread Notifications</h3>

      {unreadNotifications.length === 0 && (
        <p>No unread notifications</p>
      )}

      <ul>
        {unreadNotifications.map((n) => (
          <li key={n.id}>
            {n.message}
            <button onClick={() => markAsRead(n.id)}>
              Mark as read
            </button>
          </li>
        ))}
      </ul>

      <button onClick={clearNotifications}>
        Clear All
      </button>
    </div>
  );
}
