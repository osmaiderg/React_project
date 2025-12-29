import React from 'react'
import Sidebar from './commons/Sidebar'
import Navbar from './Navbar'

interface SidebarViewProps {
  children?: React.ReactNode;
}

const SidebarView = ({ children }: SidebarViewProps) => {
  return (
    <div className='flex'>
      <Sidebar/>
      <div className='flex-1 min-h-screen bg-gray-50'>
        <Navbar />
        <div className='p-8'>
          {children || (
            <h1 className='text-3xl font-bold text-gray-900'>Stay Organizated, Stay Productive</h1>
          )}
        </div>
      </div>
    </div>
  )
}

export default SidebarView
