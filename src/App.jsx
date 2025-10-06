import './App.css'
import { useState } from 'react'

function TodoApp() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState([]);

  function addTodo() {
    if (input.trim() === "") return;
    setTodos([...todos, input]);
    setInput("");
  }

  function deleteTodo(index) {
    setTodos(todos.filter((_, i) => i !== index));
  }

  return (
    <div className='container'>
    <div style={{ textAlign: "center" }}>
      <h2> Todo App</h2>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter a task"
      />
      <button onClick={addTodo}>Add</button>

      <ul style={{listStyle: "number"}}>
        {todos.map((todo, index) => (
          <li key={index}>{todo} <button onClick={() => deleteTodo(index)}>Delete</button> </li>
        ))}
      </ul>
    </div>
    </div>
   
  );
}

export default TodoApp;