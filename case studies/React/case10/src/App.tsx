import React, { Suspense, lazy } from "react";
import debounce from "lodash/debounce";
import { format } from "date-fns";

const Admin = lazy(() => import("./Admin"));

export default function App() {
  const formatted = format(new Date(), "yyyy-MM-dd");

  const numbers = [1, 2, 3, 4, 5];
  const doubled = numbers.map((n) => n * 2);

  const log = debounce(() => console.log("Clicked"), 300);

  return (
    <div>
      <h1>Bundle Size Demo</h1>
      <p>Today: {formatted}</p>
      <p>Doubled numbers: {doubled.join(", ")}</p>
      <button onClick={log}>Click me</button>

      <hr />

      <Suspense fallback={<div>Loading Admin...</div>}>
        <Admin />
      </Suspense>
    </div>
  );
}
