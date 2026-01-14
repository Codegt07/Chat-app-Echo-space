import React from 'react'
import Sidebar from '../componenets/Sidebar'
import MessageArea from '../componenets/MessageArea'
import UsegetMessages from '../customHooks/getMessages'


function Home() {
  getMessages()
  return (
    <div className='w-full flex h-[100vh] overflow-hidden'>
      <Sidebar/>
      <MessageArea/>
    </div>
  )
}

export default Home
