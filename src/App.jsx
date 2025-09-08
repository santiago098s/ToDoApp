import React, { useState } from 'react';
import './app.css'
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (task) => {
    const newTodo = { text: task, completed: false };
    setTodos([...todos, newTodo]);
  };

  const removeTodo = (todoToRemove) => {
    setTodos(todos.filter((todo) => todo !== todoToRemove));
  };

  const toggleComplete = (todoToToggle) => {
    setTodos(
      todos.map((todo) =>
        todo === todoToToggle
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  return (
    <div>
      <h1>Lista de Tareas</h1>
      <TodoForm addTodo={addTodo} />
      <TodoList
        todos={todos}
        removeTodo={removeTodo}
        toggleComplete={toggleComplete}
      />
    </div>
  );
}

export default App;