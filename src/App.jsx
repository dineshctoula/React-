
import { useState } from 'react';

const items = [
  { id: 1, name: 'item1', price: 100, inStock: true },
  { id: 2, name: 'item2', price: 200, inStock: false },
  { id: 3, name: 'item3', price: 300, inStock: true },
  { id: 4, name: 'item4', price: 400, inStock: false },
];

function App() {
  // Get only items that are in stock
  const availableItems = items.filter(item => item.inStock);

  // State to control the checkbox
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  // Decide which items to display
  const shown = onlyAvailable ? availableItems : items;

  return (
    <div className="App">
      <h1>Items List</h1>

      <label>
        <input
          type="checkbox"
          checked={onlyAvailable}
          onChange={() => setOnlyAvailable(!onlyAvailable)}
        />
        Show only available items
      </label>

      <ul>
        {shown.map(item => (
          <li key={item.id}>
            {item.name} - ${item.price} - 
            {item.inStock ? 'In Stock' : 'Out of Stock'}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
