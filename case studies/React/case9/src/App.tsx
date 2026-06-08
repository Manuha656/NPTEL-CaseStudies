import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Suspense, lazy } from "react";
import ErrorBoundary from "./ErrorBoundary";

const Home = lazy(() => import("./pages/Home"));
const VideoLecture = lazy(() => import("./pages/VideoLecture"));
const Forum = lazy(() => import("./pages/Forum"));
const AdminPanel = lazy(() => import("./pages/AdminPanel"));

export default function App() {
  return (
    <Router>
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/lecture/101">Lecture</Link> |{" "}
        <Link to="/forum">Forum</Link> |{" "}
        <Link to="/admin">Admin</Link>
      </nav>

      <ErrorBoundary>
        <Suspense fallback={<div>Loading page...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/lecture/:id" element={<VideoLecture />} />
            <Route path="/forum" element={<Forum />} />
            <Route path="/admin" element={<AdminPanel />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </Router>
  );
}
