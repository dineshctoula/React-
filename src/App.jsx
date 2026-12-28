
import { useState } from "react";

function Modal({ title, onClose, children }) {
  return (
    <div className="backdrop" onClick={onClose}>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
      >
        <h2>{title}</h2>

        {children}

        <button onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

function App() {
  const [open, setOpen] = useState(false);

  return (
    <div className="card">
      <h1>Your Order</h1>

      <p>2 mangoes and a box of strawberries.</p>

      <button onClick={() => setOpen(true)}>
        Open details
      </button>

      {open && (
        <Modal
          title="Order Details"
          onClose={() => setOpen(false)}
        >
          <p>Delivery: tomorrow, between 9 and 12.</p>
        </Modal>
      )}
    </div>
  );
}

export default App;
