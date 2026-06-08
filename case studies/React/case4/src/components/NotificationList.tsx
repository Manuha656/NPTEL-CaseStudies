import useNotificationStore from "../store/notificationStore";

export default function NotificationList() {
  const notifications = useNotificationStore(
    (state) => state.notifications
  );
  const markAsRead = useNotificationStore(
    (state) => state.markAsRead
  );
  const clearNotifications = useNotificationStore(
    (state) => state.clearNotifications
  );

  const unread = notifications.filter((n) => !n.read);

  return (
    <div>
      <h3>Notifications (Zustand)</h3>

      <button onClick={clearNotifications}>Clear All</button>

      <ul>
        {unread.map((n) => (
          <li key={n.id}>
            <strong>[{n.type.toUpperCase()}]</strong> {n.message}
            <button onClick={() => markAsRead(n.id)}>Mark as read</button>
          </li>
        ))}
      </ul>

      {unread.length === 0 && <p>No unread notifications 🎉</p>}
    </div>
  );
}
