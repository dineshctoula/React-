
import { useState } from 'react';

function App() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    plan: 'free',
    agree: false
  });

  function handleSubmit(e) {
    e.preventDefault();
    console.log(form);
    alert('Form submitted successfully!');
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h1>Sign Up</h1>

      <label htmlFor="name">Name</label>
      <input
        type="text"
        id="name"
        name="name"
        value={form.name}
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />

      <label htmlFor="email">Email</label>
      <input
        type="email"
        id="email"
        name="email"
        value={form.email}
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
      />

      <label htmlFor="plan">Plan</label>
      <select
        id="plan"
        name="plan"
        value={form.plan}
        onChange={(e) =>
          setForm({ ...form, plan: e.target.value })
        }
      >
        <option value="free">Free</option>
        <option value="premium">Premium</option>
      </select>

      <label>
        <input
          type="checkbox"
          checked={form.agree}
          onChange={(e) =>
            setForm({ ...form, agree: e.target.checked })
          }
        />
        I agree to the terms and conditions.
      </label>

      <button type="submit">Sign Up</button>

      <pre>{JSON.stringify(form, null, 2)}</pre>
    </form>
  );
}

export default App;
