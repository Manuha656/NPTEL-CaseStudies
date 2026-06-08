import { useSessionStore } from "../store/sessionStore";

export default function SessionPanel() {
  const { userId, role, login, logout } =
    useSessionStore();

  if (!userId) {
    return (
      <button
        onClick={() =>
          login("user-1", "token-123", Date.now() + 60_000)
        }
      >
        Login
      </button>
    );
  }

  return (
    <div>
      <p>User: {userId}</p>
      <p>Role: {role}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
