import React, { useState, useEffect } from 'react';
import './App.css';
import UserProfile from './components/UserProfile';
import TodoList from './components/TodoList';
import Counter from './components/Counter';

function App() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Issue 1: Missing dependency in useEffect
  useEffect(() => {
    // Simulating API call
    setTimeout(() => {
      const mockUsers = [
        { id: 1, name: 'John Doe', email: 'john@example.com', age: 25 },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 30 },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com', age: 35 }
      ];
      setUsers(mockUsers);
      setSelectedUser(mockUsers[0]); // Issue 2: This might cause issues
      setLoading(false);
    }, 1000);
  }, []); // Missing selectedUser dependency

  const handleUserSelect = (user) => {
    setSelectedUser(user);
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>React Debug Sample App</h1>
      </header>
      <main style={{ padding: '20px' }}>
        <div style={{ display: 'flex', gap: '20px' }}>
          <div style={{ flex: 1 }}>
            <h2>Users</h2>
            {users.map(user => (
              <div 
                key={user.id} 
                onClick={() => handleUserSelect(user)}
                style={{ 
                  padding: '10px', 
                  border: '1px solid #ccc', 
                  margin: '5px 0',
                  cursor: 'pointer',
                  backgroundColor: selectedUser?.id === user.id ? '#e0e0e0' : 'white'
                }}
              >
                {user.name}
              </div>
            ))}
          </div>
          <div style={{ flex: 2 }}>
            {selectedUser && (
              <UserProfile 
                user={selectedUser} 
                onUpdate={setSelectedUser}
              />
            )}
          </div>
        </div>
        
        <div style={{ marginTop: '40px', display: 'flex', gap: '20px' }}>
          <Counter />
          <TodoList />
        </div>
      </main>
    </div>
  );
}

export default App;
