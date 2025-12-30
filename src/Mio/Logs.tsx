import React from 'react'
import Header from '../components/Header'
import Sidebar2 from '../components/Sidebar2'

const Logs = () => {
  return (
    <div className='flex flex-col w-full bg-gray-900 text-gray-100'>
        <div className='grid grid-cols-2'>
             <Sidebar2 />
      <Header/>
        </div>
       
    </div>
  )
}

export default Logs
