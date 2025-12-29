import React from 'react'

const ServiceCard = ({icon, title, description}) => {
    return (
        <div className="p-8 border-t-4 border-blue-700 rounded-lg shadow-lg hover:shadow-xl transition duration-300 bg-white">
            <div className="text-blue-700 text-5xl mb-4">{icon}</div>
            <h4 className="text-2xl font-bold mb-3 text-gray-900">{title}</h4>
            <p className="text-gray-600 leading-relaxed">{description}</p>
        </div>
    )
}

export default ServiceCard
