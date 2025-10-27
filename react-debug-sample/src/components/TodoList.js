import React, { useState, useCallback } from 'react';

const TodoItem = ({ todo, onToggle, onDelete }) => {
  // Issue 9: Missing React.memo for performance
  console.log(`Rendering TodoItem: ${todo.text}`);
  
  return (
    <div style={{ 
      display: 'flex', 
      alignItems: 'center', 
      padding: '5px 0',
      textDecoration: todo.completed ? 'line-through' : 'none'
    }}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        style={{ marginRight: '10px' }}
      />
      <span style={{ flex: 1 }}>{todo.text}</span>
      <button 
        onClick={() => onDelete(todo.id)}
        style={{ marginLeft: '10px', color: 'red' }}
      >
        Delete
      </button>
    </div>
  );
};

const TodoList = () => {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Debug with React DevTools', completed: false },
    { id: 3, text: 'Build awesome apps', completed: false }
  ]);
  const [newTodo, setNewTodo] = useState('');
  const [filter, setFilter] = useState('all'); // all, active, completed

  const addTodo = () => {
    if (newTodo.trim()) {
      const newId = Math.max(...todos.map(t => t.id), 0) + 1;
      setTodos(prev => [...prev, {
        id: newId,
        text: newTodo.trim(),
        completed: false
      }]);
      setNewTodo('');
    }
  };

  // Issue 10: These functions are recreated on every render
  const toggleTodo = (id) => {
    setTodos(prev => prev.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  // Issue 11: Expensive filtering on every render
  const filteredTodos = todos.filter(todo => {
    console.log('Filtering todos...'); // This will log on every render
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  return (
    <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px' }}>
      <h3>Todo List</h3>
      
      <div style={{ marginBottom: '10px' }}>
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Add new todo..."
          style={{ marginRight: '10px', padding: '5px' }}
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label>Filter: </label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div>
        {filteredTodos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        ))}
      </div>

      <div style={{ marginTop: '10px', fontSize: '12px', color: '#666' }}>
        Total: {todos.length} | 
        Active: {todos.filter(t => !t.completed).length} | 
        Completed: {todos.filter(t => t.completed).length}
      </div>
    </div>
  );
};

export default TodoList;