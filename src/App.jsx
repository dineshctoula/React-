
import { createContext, useState } from 'react';

const ThemeContext = createContext('light');

const products = ['Apples', 'Oranges', 'Bananas', 'Grapes'];

function Header({ count }) {
  return (
    <header className="bar">
      <h1>My App</h1>
      <p>Items in cart: {count}</p>
    </header>
  );
}

function Product({ name, onAdd }) {
  return (
    <div className="item">
      <h2>{name}</h2>
      <button onClick={onAdd}>Add to Cart</button>
    </div>
  );
}

function App() {
  const [count, setCount] = useState(0);
  const [theme, setTheme] = useState('light');

  function toggleTheme() {
    setTheme(theme === 'light' ? 'dark' : 'light');
  }

  return (
    <ThemeContext.Provider value={theme}>
      <div className={theme}>
        <Header count={count} />

        <button onClick={toggleTheme}>
          Change Theme
        </button>

        {products.map((product) => (
          <Product
            key={product}
            name={product}
            onAdd={() => setCount(count + 1)}
          />
        ))}
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
