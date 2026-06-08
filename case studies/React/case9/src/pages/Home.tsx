import React, { Suspense, useState } from "react";

const Quiz = React.lazy(() => import("../components/Quiz"));
const ProfileSettings = React.lazy(
  () => import("../components/ProfileSettings")
);

export default function Home() {
  const [showQuiz, setShowQuiz] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  return (
    <div>
      <h1>EduStream Home</h1>

      <button onClick={() => setShowQuiz(true)}>Take Quiz</button>
      {showQuiz && (
        <Suspense fallback={<div>Loading Quiz...</div>}>
          <Quiz />
        </Suspense>
      )}

      <hr />

      <button onClick={() => setShowSettings(true)}>Open Settings</button>
      {showSettings && (
        <Suspense fallback={<div>Loading Settings...</div>}>
          <ProfileSettings />
        </Suspense>
      )}
    </div>
  );
}
