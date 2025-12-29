import React, { useState } from 'react'
import { FaBars, FaCalendar, FaHome } from 'react-icons/fa'

const Sidebar = () => {

    const [sidebarOpen, setSidebarOpen] = useState(false)

    const navItems = [
        {name: "Dashboard", icon: FaHome},
        {name: "Projects", icon: FaHome},
        {name: "Calendar", icon: FaCalendar},
        {name: "Dcuments", icon: FaCalendar},
        {name: "Reports", icon: FaHome},

    ]
    return (
        <div className='flex bg-gray-100 h-screen '>

            {/*Sidebar*/}
            <div className={`fixed bg-white w-64 h-screen shadow ${sidebarOpen ? "translate-x-0" : "-translate-x-64"}
                lg:translate-x-0 lg:static`}
            >
                <div className='p-4 flex justify-between'>
                    <div className='text-xl font-bold'>Logo</div>
                    <button className='lg:hidden' onClick={()=>setSidebarOpen}>X</button>
                </div>

                {/*navigation bar*/}
                <div className='p-4 space-y-2'>
                    {navItems.map(item =>{
                        return(
                            <div>
                                <div>{item.icon}</div>
                                <div>{item.name}</div>
                            </div>
                        )
                        })}

                </div>

            </div>

            {/*main content*/}
            <main className='flex-1'>
                <header className='bg-white flex justify-between p-4'>
                    <button className='p-2 text-xl font-bold' onClick={() => setSidebarOpen}><FaBars /></button>
                    <h1>Dashboard</h1>
                    <div className='bg-gray-300 w-10 h-10 rounded-full'></div>
                </header>

            </main>
        </div>
    )
}

export default Sidebar
