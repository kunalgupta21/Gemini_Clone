import React from 'react'
import SideBar from './components/sideBar/SideBar'
import Main from './components/main/Main'

const App = () => {
  return (
    <div className='flex h-screen bg-[#0d0f14] text-white overflow-hidden'>
      <SideBar />
      <Main />
    </div>
  )
}

export default App
