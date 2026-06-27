import React, { useState } from 'react'

export default function Taskform({addTask}) {
    const [task, setTask] = useState("");
    const[priority, setPriority] = useState("Medium");
    const [category,setCategory] = useState("General");
    
    const handlesubmit = (e) => {
      e.preventDefault();
      addTask({text: task, priority, category, completed: false}) 

      //reset
      setTask('');
      setPriority("medium");
      setCategory("general");
    } 
  return (
    <div>
      <form className='task-form' onSubmit={handlesubmit}>
        <div id = 'inp'>
            <input type = 'text' placeholder='Enter your task....' onChange = {(e) => setTask(e.target.value)} value = {task}/>
            {/* <h6>{task} {priority} {category}</h6> */}
        </div>
        <div>
            <select onChange={(e) =>setPriority(e.target.value)} value = {priority} className='selectstyle'>
                <option value = "high">High</option>
                <option value = "medium">Medium</option>
                <option value = "low">Low</option>
            </select>

             <select onChange={(e) =>setCategory(e.target.value)} value = {category} className='selectstyle'>
                <option value = "general">Genrel</option>
                <option value = "work">Work</option>
                <option value = "personal">Personal</option>
            </select>
            <span><button type = 'submit'>Add task</button></span>
        </div>
      </form>
    </div>
  )
}
