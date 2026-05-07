import React from 'react'
import SideBar from './components/sideBar/SideBar'
import Main from './components/main/Main'

const App = () => {
  return (
    <div className='flex h-screen bg-white text-gray-900 overflow-hidden'>
      <SideBar />
      <Main />
    </div>
  )
}

export default App