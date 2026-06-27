import React, { useEffect, useState } from 'react'
import Taskform from '../Components/Taskform'
import Tasklist from '../Components/Tasklist'
import Progresstaskbar from '../Components/Progresstaskbar'
export default function App() {
  const[tasks,setTasks] = useState([]);
  useEffect(() => {
    localStorage.setItem("tasks",JSON.stringify(tasks))
  });

  const addTask = (task) => {
    setTasks([...tasks, task]);
  }
  
  const updateTask = (updatedTask, index) => {
          const newtasks = [...tasks];
          newtasks[index] = updatedTask;
          setTasks(newtasks);
  }
  const deleteTask = (index) => {
              setTasks(tasks.filter((_ , i) => i != index)) 
  }
  const clearTasks = () => {
  setTasks([]);
}
  return (
    <div className='app'>
      <h1 class="logo">Dooit</h1>
      <p class="tagline">Stay Focused. Get Things Done.</p>
      
      <Taskform  addTask = {addTask}/>
      <Tasklist tasks = {tasks} 
      updateTask = {updateTask}
      deleteTask = {deleteTask} />
      
      <Progresstaskbar tasks={tasks}/>
      {tasks.length>0 && 
      (<button onClick={clearTasks}
        className='clear-btn'>
          Clear All Tasks</button>)}
    </div>
  )
}
