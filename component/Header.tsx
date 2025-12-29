import React from 'react'

const Header = () => {
    return (
        <header className="bg-white border-b border-gray-200 p-4">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <h1 className="text-2xl font-extrabold text-blue-900 tracking-wider">
                    Firma | <span className="text-blue-600">Asesores</span>
                </h1>
                <nav>
                    {/* Enlaces con un color de acento profesional */}
                    <a href="#" className="text-gray-700 hover:text-blue-700 ml-6 font-medium">Servicios</a>
                    <a href="#" className="text-gray-700 hover:text-blue-700 ml-6 font-medium">Auditoría</a>
                    <a href="#" className="text-gray-700 hover:text-blue-700 ml-6 font-medium">Nosotros</a>
                    <a href="#" className="bg-blue-700 text-white px-5 py-2 rounded-lg ml-6 hover:bg-blue-800 transition duration-300 shadow-md">
                        Contacto
                    </a>
                </nav>
            </div>
        </header>
    )
}

export default Header
