import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [stepSize, setStepSize] = useState(1);

  return (
    <div className="counter-container">
      <h2>Counter App</h2>

      <h1>{count}</h1>

      <input
        type="number"
        value={stepSize}
        onChange={(e) => setStepSize(Number(e.target.value))}
        placeholder="Step Size"
      />

      <br />
      <br />

      <button onClick={() => setCount(count + stepSize)}>
        Increment
      </button>

      <button onClick={() => setCount(count - stepSize)}>
        Decrement
      </button>

      <button onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}

export default Counter;