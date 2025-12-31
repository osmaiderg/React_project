import React from 'react'
import { FaBriefcase, FaChartLine, FaCoins, FaHome, FaPercent, FaRocket, FaTools, FaUser } from 'react-icons/fa'
import { FaGear, FaGears } from 'react-icons/fa6'

const Sidebar = () => {
  return (
    <div className="hidden md:flex md:flex-shrink-0 rounded-full">
            <div className="flex flex-col w-54 bg-blue-800 text-white">
                <div className="flex items-center justify-center h-16 px-4 bg-blue-900">
                    <span className="text-xl font-semibold">KPMG</span>
                </div>
                <div className="flex flex-col flex-grow px-4 py-4 p-10 overflow-y-auto">
                    <nav className="flex-1 space-y-2">
                        <a href="#" className="flex items-center px-4 py-2 text-sm font-medium rounded-md bg-blue-700 text-white">
                            <i className="mr-3"><FaHome/></i>
                            Dashboard
                        </a>
                        
                        <a href="#" className="flex items-center px-4 py-2 text-sm font-medium rounded-md hover:bg-blue-700 text-white">
                            <i className="mr-3"><FaCoins/></i>
                            Taxes
                        </a>
                        <a href="#" className="flex items-center px-4 py-2 text-sm font-medium rounded-md hover:bg-blue-700 text-white">
                            <i className="mr-3"><FaUser/></i>
                            User
                        </a>
                        <a href="#" className="flex items-center px-4 py-2 text-sm font-medium rounded-md hover:bg-blue-700 text-white">
                            <i className="mr-3"><FaBriefcase/></i>
                            Services
                        </a>
                        <a href="#" className="flex items-center px-4 py-2 text-sm font-medium rounded-md hover:bg-blue-700 text-white">
                            <i className="mr-3"><FaChartLine/></i>
                            Reports
                        </a>
                        <a href="#" className="flex items-center px-4 py-2 text-sm font-medium rounded-md hover:bg-blue-700 text-white">
                            <i className="mr-3"><FaGear/></i>
                            Settings
                        </a>
                    </nav>
                </div>
                <div className="p-4 border-t border-blue-700">
                    <div className="flex items-center">
                        <img src="https://randomuser.me/api/portraits/women/11.jpg" alt="User" className='w-10 h-10 rounded-full' />
                        <div className="ml-3">
                            <p className="text-sm font-medium">Sarah Johnson</p>
                            <p className="text-xs text-blue-200">Admin</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
  )
}

export default Sidebar
