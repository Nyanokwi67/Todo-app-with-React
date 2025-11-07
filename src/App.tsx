import React, { useState } from 'react';
import type { Theme } from './types/todo';
import { useTodos } from './hooks/useTodos';
import { useLocalStorage } from './hooks/useLocalStorage';
import Header from './components/Header';
import TodoList from './components/TodoList';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [theme, setTheme] = useLocalStorage<Theme>('theme', 'light');
  const {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    setFilter,
    filter,
    activeTodosCount,
  } = useTodos();

  const [newTodoText, setNewTodoText] = useState<string>('');

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTodoText.trim()) {
      addTodo(newTodoText);
      setNewTodoText('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleAddTodo(e);
    }
  };

  return (
    <div className={`app ${theme}`}>
      <div className="header-bg"></div>
      
      <div className="container">
        <Header theme={theme} toggleTheme={toggleTheme} />
        
        <div className="input-container">
          <div className="checkmark-input"></div>
          <input
            type="text"
            className="todo-input"
            placeholder="Create a new todo..."
            value={newTodoText}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewTodoText(e.target.value)}
            onKeyPress={handleKeyPress}
          />
        </div>

        <TodoList
          todos={todos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />

        {todos.length > 0 && (
          <Footer
            activeTodosCount={activeTodosCount}
            currentFilter={filter}
            onFilterChange={setFilter}
            onClearCompleted={clearCompleted}
          />
        )}

        <p className="instruction">Drag and drop to reorder list</p>
      </div>
    </div>
  );
};

export default App;