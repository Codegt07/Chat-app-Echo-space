import React from 'react'
import Sidebar from '../componenets/Sidebar'
import MessageArea from '../componenets/MessageArea'
import UseGetMessages from '../customHooks/UseGetMessages'


function Home() {
  UseGetMessages()
  return (
    <div className='w-full flex h-[100vh] overflow-hidden'>
      <Sidebar/>
      <MessageArea/>
    </div>
  )
}

export default Home
