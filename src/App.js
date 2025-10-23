import { useState, useEffect } from 'react';
import TaskList from './components/TaskList';
import AddTaskForm from './components/AddTaskForm';
import './styles/app.css';


const getStoredTasks = () => {
  const stored = localStorage.getItem('tasks')
  return stored ? JSON.parse(stored) : [];

};

function App() {
   const [ tasks, setTasks ] = useState(getStoredTasks());
   const [showConfirm, setShowConfirm] = useState(false);


   useEffect(() => {
    localStorage.setItem('task', JSON.stringify(tasks));
   })

   const addTask = (taskText) => {
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false
    };
    setTasks([...tasks, newTask]);
    };

    const toggleTask = (id) => {
      setTasks(tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed} : task

      ))
    };

  

    return (
      <div className="app-container">
        <h1> Task Tracker</h1>
        <AddTaskForm onAdd={addTask}/>
        <TaskList tasks={tasks} onToggle={toggleTask}/>
        {!showConfirm ? (
          <button onClick={() => setShowConfirm(true)} className="clear-btn">Clear all Tasks</button>

        ) : (
          <div className="confirm-dialog">
            <p>Are you sure you want to clear all tasks?</p>
            <button onClick={() => setTasks([])}>Yes, Clear</button>
            <button onClick={() => setShowConfirm(false)}>Cancel</button>
          </div>
        )}
      </div>
    )
   }


export default App;
