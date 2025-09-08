import React from 'react';
import './TodoItem.css'

const TodoItem = ({ todo, removeTodo, toggleComplete }) => {
  return (
    <li className='items'
      style={{
        textDecoration: todo.completed ? 'line-through' : 'none',
        color: todo.completed ? 'gray' : 'black',
      }}
    >
       <input 
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleComplete(todo)}
      />
       <span className="task-text">{todo.text}</span>
      <button className='button' onClick={() => removeTodo(todo)}>Eliminar</button>
     
       
    </li>
  );
};

export default TodoItem;