import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

const FILTERS = [
  { key: "semua", label: "Semua" },
  { key: "aktif", label: "Aktif" },
  { key: "selesai", label: "Selesai" },
];

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("semua");

  const addTodo = (text) => {
    const newTodo = { id: Date.now(), text, completed: false };
    setTodos((prev) => [...prev, newTodo]);
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const totalCount = todos.length;
  const completedCount = todos.filter((todo) => todo.completed).length;

  const visibleTodos = todos.filter((todo) => {
    if (filter === "aktif") return !todo.completed;
    if (filter === "selesai") return todo.completed;
    return true;
  });

  return (
    <div className="app">
      <h1>To-Do List</h1>

      <TodoForm onAdd={addTodo} />

      <div className="stats">
        <span>Total: {totalCount}</span>
        <span>Selesai: {completedCount}</span>
      </div>

      {/* Bonus: filter */}
      <div className="filters">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            className={filter === f.key ? "filter-btn active" : "filter-btn"}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <TodoList
        todos={visibleTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />
    </div>
  );
}

export default App;
