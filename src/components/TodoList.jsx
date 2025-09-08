import React from 'react';
import TodoItem from './TodoItem';


const TodoList = ({ todos, removeTodo, toggleComplete }) => {
  return (
    <div>
      {todos.length === 0 ? (
        <p>No hay tareas</p>
      ) : (
        <ul >
          {todos.map((todo, index) => (
            <TodoItem
              key={index}
              todo={todo}
              removeTodo={removeTodo}
              toggleComplete={toggleComplete}
            />
          ))}
        </ul>
      )}
    </div>
  );
};

export default TodoList;