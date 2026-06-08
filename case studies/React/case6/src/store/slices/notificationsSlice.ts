export interface Notification {
  id: string;
  message: string;
  read: boolean;
}

export interface NotificationsSlice {
  notifications: Notification[];
  addNotification: (n: Notification) => void;
  markAsRead: (id: string) => void;
  clearNotifications: () => void;
}

export const createNotificationsSlice = (set: any) => ({
  notifications: [] as Notification[],

  addNotification: (n: Notification) =>
    set((state: NotificationsSlice) => ({
      notifications: [...state.notifications, n],
    })),

  markAsRead: (id: string) =>
    set((state: NotificationsSlice) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    })),

  clearNotifications: () =>
    set({ notifications: [] }),
});
