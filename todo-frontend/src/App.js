import React, { useState, useEffect } from 'react';
// Task #2: Bootstrap requirement
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  
  // Backend URL on Port 5000 [cite: 24, 37]
  const API_URL = 'http://localhost:5000/todos';

  // Fetch Todos (GET) [cite: 38, 78]
  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setTodos(data))
      .catch(err => console.error("Error fetching:", err));
  }, []);

  // Add Todo (POST) [cite: 44, 79]
  const addTodo = () => {
    if (!task) return;
    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ task, completed: false })
    })
    .then(res => res.json())
    .then(newTodo => {
      setTodos([...todos, newTodo]);
      setTask('');
    });
  };

  // Task #1: Update/Edit Logic (PATCH) [cite: 80, 82]
  const updateTodo = (id) => {
    fetch(`${API_URL}/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ task: editText })
    })
    .then(res => res.json())
    .then(updatedTodo => {
      setTodos(todos.map(t => (t.id === id ? updatedTodo : t)));
      setEditingId(null);
      setEditText('');
    });
  };

  // Delete Todo (DELETE) [cite: 54, 81]
  const deleteTodo = (id) => {
    fetch(`${API_URL}/${id}`, { method: 'DELETE' })
      .then(() => setTodos(todos.filter(t => t.id !== id)));
  };

  // Task #2: Styled with Bootstrap 
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <h1 className="text-center mb-4 text-primary">To-Do List</h1>
          
          <div className="input-group mb-4 shadow-sm">
            <input 
              type="text"
              className="form-control"
              placeholder="Add a new task..."
              value={task} 
              onChange={(e) => setTask(e.target.value)}
            />
            <button className="btn btn-primary" onClick={addTodo}>Add Task</button>
          </div>

          <ul className="list-group shadow-sm">
            {todos.map(t => (
              <li key={t.id} className="list-group-item d-flex justify-content-between align-items-center">
                {editingId === t.id ? (
                  <input 
                    className="form-control form-control-sm me-2"
                    value={editText} 
                    onChange={(e) => setEditText(e.target.value)} 
                  />
                ) : (
                  <span className={t.completed ? "text-decoration-line-through" : ""}>{t.task}</span>
                )}
                
                <div className="btn-group">
                  {editingId === t.id ? (
                    <button className="btn btn-success btn-sm" onClick={() => updateTodo(t.id)}>Save</button>
                  ) : (
                    <button 
                      className="btn btn-outline-warning btn-sm" 
                      onClick={() => { setEditingId(t.id); setEditText(t.task); }}
                    >
                      Edit
                    </button>
                  )}
                  <button className="btn btn-outline-danger btn-sm" onClick={() => deleteTodo(t.id)}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;