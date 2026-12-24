
import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('John Doe');
  function handleClick() {
    setCount(count + 1);
  }

  return (
    <div>
      <h1>Hello React</h1>

      <h2>Count: {count}</h2>

      <button onClick={handleClick}>
        Click me
      </button>
      <button onClick={() => setCount(count - 1)}>
        Decrease
      </button>
      <button onClick={() => setCount(0)}>
        Reset
      </button>
<input type="text" value={name} onChange={(e) => setName(e.target.value)}  placeholder="Enter your name"/>
<p>Hello, {name}! </p>
    </div>
  );
}

export default App;
