// import React from 'react'
import Navbar from './components/Navbar'
import Welcome from './components/Welcome'

const App = () => {
  return (
    <div className='min-h-screen bg-gray-100'>
      <Navbar />
      <main className='p-4'>
        <Welcome />
      </main>
    </div>
  )
}

export default App
