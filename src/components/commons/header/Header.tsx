import React from 'react'
import { FaBell, FaComment, FaEnvelope, FaInbox, FaPaperPlane } from 'react-icons/fa'

const Header = () => {
    return (

        <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200">
            <div className="flex items-center">
                <button className="md:hidden text-gray-500 focus:outline-none">
                    <i className="fas fa-bars"></i>
                </button>
                <h1 className="text-xl font-semibold text-gray-800 ml-4">Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
                <button className="text-gray-500 focus:outline-none">
                    <i className=""><FaBell/></i>
                </button>
                <button className="text-gray-500 focus:outline-none">
                    <i className=""><FaEnvelope/></i>
                </button>
                <div className="relative">
                    <button className="flex items-center focus:outline-none">
                        <img src="https://randomuser.me/api/portraits/women/11.jpg" alt="User" className='w-8 h-8 rounded-full' />
                    </button>
                </div>
            </div>
        </header>


    )
}

export default Header
