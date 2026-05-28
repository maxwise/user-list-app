import React from 'react';
import UserList from './UserList';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1>🌟 User Directory</h1>
        <p>Fetching data from JSONPlaceholder API</p>
      </header>
      
      <main>
        <UserList />
      </main>
    </div>
  );
}

export default App;