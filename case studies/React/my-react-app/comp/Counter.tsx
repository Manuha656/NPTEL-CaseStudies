import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count-1)}>-</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </>
  );
}

type Prop={
    name: string;
}
function Welcome({ name }:Prop) {
  return <h2>Welcome {name}</h2>;
}


export {Counter ,Welcome};