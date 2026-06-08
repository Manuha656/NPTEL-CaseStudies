import { useState } from "react";

export default function UnrelatedCounter() {
  const [count, setCount] = useState(0);

  console.log("Rendering Counter");

  return (
    <div>
      <p>Unrelated counter: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}
