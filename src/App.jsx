
import { useState, useEffect } from 'react';

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prevSeconds) => prevSeconds + 1);
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div>
      <h2>Timer</h2>
      <p>Seconds: {seconds}</p>
    </div>
  );
}

function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Count changed: ${count}`;
  }, [count]);

  return (
    <div className="card">
      <h1>Effects</h1>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <p>Count: {count}</p>

      <Timer />
    </div>
  );
}

export default App;
