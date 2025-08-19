import React, { useState, useEffect } from 'react';
import './App.css';
import { getTodos, createTodo, updateCompletion, deleteTodo as deleteTodoApi } from './services/api';
import TodoInput from './components/TodoInput';
import TodoItem from './components/TodoItem';

interface Todo {
  id: number;
  content: string;
  is_completed: boolean;
  created_at: string;
  updated_at: string;
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch todos from backend
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const data = await getTodos();
      setTodos(data);
    } catch (error) {
      console.error('Error fetching todos:', error);
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async (content: string) => {
    try {
      const response = await createTodo(content);
      if (response.todo) {
        setTodos([...todos, response.todo]);
      }
    } catch (error) {
      console.error('Error adding todo:', error);
    }
  };

  const toggleComplete = async (id: number) => {
    try {
      await updateCompletion(id);
      setTodos(todos.map(todo =>
        todo.id === id ? { ...todo, is_completed: !todo.is_completed } : todo
      ));
    } catch (error) {
      console.error('Error updating todo:', error);
    }
  };

  const deleteTodo = async (id: number) => {
    try {
      await deleteTodoApi(id);
      setTodos(todos.filter(todo => todo.id !== id));
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Todo List</h1>
      </header>
      
      <main className="App-main">
        <TodoInput onAddTodo={addTodo} />
        
        {loading ? (
          <div className="loading">Loading todos...</div>
        ) : (
          <div className="todo-list">
            {todos.length === 0 ? (
              <p className="no-todos">No todos yet. Add one above!</p>
            ) : (
              todos.map(todo => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggleComplete={toggleComplete}
                  onDelete={deleteTodo}
                />
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
