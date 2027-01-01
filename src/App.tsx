// import React from 'react'
import Navbar from './components/Navbar'
import Statcard from './components/Statcard'
import Welcome from './components/Welcome'
import { useState } from 'react'

const App = () => {
  const [tasks, setTasks] = useState<number>(0);

  return (
    <div className='min-h-screen bg-gray-100'>
      <Navbar />
      <main className='p-4'>
        <Welcome />
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4 p-4'>
      <Statcard title='Total Tasks' value={tasks} icon={<span role='img' aria-label='tasks'>📋</span>} />
        <Statcard title='Completed Tasks' value={0} icon={<span role='img' aria-label='completed'>✅</span>} />
        <Statcard title='Pending Tasks' value={tasks} icon={<span role='img' aria-label='pending'>⏳</span>} />
        <button type='button' className='bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-2xl
         mt-4' onClick={() => setTasks(tasks + 1)}>
          Add Task
        </button>
      </div>
        
      </main>
      
    </div>
  )
}

export default App
