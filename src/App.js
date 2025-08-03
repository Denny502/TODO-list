import logo from './logo.svg';
import './App.css';
import React from 'react';
import AddTask from './Components/AddTask';
import ListTask from './Components/ListTask';

function App() {
  return (
    <div className="App">
      <h1>Todo App with Redux</h1>
      <AddTask />
      <ListTask />
    </div>
  );
}


export default App;
