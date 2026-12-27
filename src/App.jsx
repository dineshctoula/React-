
import { useReducer, useState } from "react";

function reducer(notes, action) {
  switch (action.type) {
    case 'added':
      return [
        ...notes,
        {
          id: Date.now(),
          text: action.text
        }
      ];

    case 'deleted':
      return notes.filter(note => note.id !== action.id);

    case 'edited':
      return notes.map(note =>
        note.id === action.id
          ? { ...note, text: action.text }
          : note
      );

    default:
      throw new Error('Unknown action: ' + action.type);
  }
}

function App() {
  const [notes, dispatch] = useReducer(reducer, []);
  const [text, setText] = useState('');

  function handleAdd() {
    if (text.trim() === '') return;

    dispatch({
      type: 'added',
      text: text
    });

    setText('');
  }

  return (
    <div>
      <h1>My Notes</h1>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter a note"
      />

      <button onClick={handleAdd}>Add Note</button>

      {notes.map(note => (
        <div key={note.id}>
          <p>{note.text}</p>

          <button
            onClick={() =>
              dispatch({ type: 'deleted', id: note.id })
            }
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
