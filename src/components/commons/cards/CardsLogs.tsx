import React from 'react'
import { FaBold, FaBug, FaHandPointer, FaPlay, FaTags, FaUser } from 'react-icons/fa'

const CardsLogs = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <div className="p-3 rounded-full bg-blue-100 text-blue-600">
            <i className="text-xl"><FaTags/></i>
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-500">Tikets</p>
            <p className="text-2xl font-semibold text-gray-800">120</p>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <div className="p-3 rounded-full bg-green-100 text-green-600">
            <i className="text-xl"><FaUser/></i>
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-500">Users</p>
            <p className="text-2xl font-semibold text-gray-800">15</p>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <div className="p-3 rounded-full bg-yellow-100 text-yellow-600">
            <i className="text-xl"><FaBug/></i>
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-500">Bugs</p>
            <p className="text-2xl font-semibold text-gray-800">12</p>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <div className="p-3 rounded-full bg-red-100 text-red-600">
            <i className="text-xl"><FaHandPointer/></i>
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-500">Actions</p>
            <p className="text-2xl font-semibold text-gray-800">8</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CardsLogs
