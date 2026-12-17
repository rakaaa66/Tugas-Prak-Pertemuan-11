function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className="todo-item">
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span className={todo.completed ? "text done" : "text"}>
          {todo.text}
        </span>
      </label>
      <button
        type="button"
        className="delete-btn"
        onClick={() => onDelete(todo.id)}
      >
        Hapus
      </button>
    </li>
  );
}

export default TodoItem;
