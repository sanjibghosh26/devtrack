// import React from 'react'
import{ PackageCheck } from 'lucide-react'


const Navbar = () => {
  return (
    <nav className='flex items-center p-4 bg-gray-800 text-white'>
      <PackageCheck />
      <h1 className='text-xl font-bold ml-2'>DevTrack</h1>
      <button type='button' className='ml-auto bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'>
        Dashboard
      </button>
    </nav>
  )
}

export default Navbar
