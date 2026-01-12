import React from 'react';
import './TodoItem.css';

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className={`todo-item ${todo.done ? 'done' : ''}`}>
      <span 
        className="todo-text" 
        onClick={onToggle}
      >
        {todo.text}
      </span>
      <button 
        className="delete-button"
        onClick={onDelete}
      >
        Удалить
      </button>
    </div>
  );
}

export default TodoItem;

