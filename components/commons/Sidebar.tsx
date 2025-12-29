import { motion } from 'motion/react'
import React, { useState } from 'react'
import { FaBars, FaBook, FaCalendar, FaChartLine, FaCog, FaHome, FaSearch, FaUser } from 'react-icons/fa';
import NavItems from './NavItems';
import { TbTooltip } from 'react-icons/tb';

const Sidebar = () => {

    const [isOpen, setIsOpen] = useState(false);

    const menuItems = [
        { icon: <FaHome />, text: "Home" },
        { icon: <FaUser />, text: "User" },
        { icon: <FaCog />, text: "Settings" },
        { icon: <FaChartLine />, text: "Analytics" },
        { icon: <FaBook />, text: "Library" },
        { icon: <FaCalendar />, text: "Calendar" },
        { icon: <FaSearch />, text: "Search" },
        

    ];

    return (
        <div>
            <motion.div initial={{ width: 60 }}
                animate={{ width: isOpen ? 240 : 60 }}
                transition={{ duration: 0.4 }}
                className='bg-gray-900 h-screen text-white p-4'
            >
                <div className='flex items-center justify-center mb-4'>
                    <button className='text-xl hover:text-blue-400' onClick={() => setIsOpen((prev) => !prev)}><FaBars /></button>
                </div>
                <nav className='flex flex-col gap-11'>
                    {menuItems.map((item, index) => (
                        <NavItems 
                        key={index} 
                        icon={item.icon} 
                        text={item.text} 
                        isOpen={isOpen} 
                        setIsOpen={setIsOpen} />
                    ))}
                </nav>
            </motion.div>
            
        </div>
    )
}

export default Sidebar
