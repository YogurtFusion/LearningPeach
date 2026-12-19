import { useState } from "react";
import { Count } from "./Count";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="">
      <button onClick={() => setCount((prevcount) => prevcount + 1)}>+</button>
      <button onClick={() => setCount((prevcount) => prevcount - 1)}>-</button>
  
        <Count number={count} />

    </div>
  );
}
