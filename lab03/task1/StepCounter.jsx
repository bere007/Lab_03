import { useState } from "react";

function StepCounter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Шаги: {count}</h2>
      <button onClick={() => setCount(count + 1)}>
        +1 шаг
      </button>
    </div>
  );
}

export default StepCounter;
