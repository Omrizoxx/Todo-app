import React from "react";
import AddTask from "./components/addTasks";
import ListTask from "./components/TasksList";
import Footer from "./components/footer";
import './App.css'; // Assuming you have some styles in App.css

function App() {
  return (
    <div className="app-container">
      <h1>Oyoo ToDo App</h1>
      <AddTask />
      <ListTask />
      <Footer />
    </div>
  );
}

export default App;
