import React, { use } from 'react'

import { useState } from 'react'

import './App.css'

const App = () => {

  const [task, setTask] = useState('');

  const [tasks, setTasks] = useState([]);

  const Add_Task = () => {

    if (task.trim() === '') {
      alert('Please Enter a Task')
      return
    }

    setTasks([...tasks, {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      data: task
    }])
    setTask('')
  }

  const completed = (id) => {
    console.log('deleting : ',id)
    setTasks(tasks.filter((item) => item.id !== id))
  }
  return (
    <div>
      <div id='mainbody'>
        <h3>TODO-TAKS</h3>

        <input type='text'
          placeholder='Enter your Task !'
          value={task}
          onChange={(e) => {
            setTask(e.target.value)
          }} />

        <button onClick={Add_Task}>Add</button>

        <ul>
          {tasks && tasks.map((item) => (
            <li key={item.id}>{item.data}<space> </space><small><small><sup>{item.date}</sup></small></small><button onClick={() => completed(item.id)}>Completed</button></li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App


