import React from 'react'

const Header = () => {
  return (
    <header className="bg-gray-800 p-4 border-b border-gray-700 shadow-xl h-16">
      <div className="flex justify-start items-center space-x-8 text-sm  mx-auto">
        
        {/* Nota: Se simplifica la alineación a 'justify-start' para replicar el diseño de la imagen */}
        
        {/* Usuario */}
        <div className="flex items-center space-x-2">
          <span className="text-blue-400">⚫</span>
          <span className="font-semibold text-gray-300">Usuario:</span>
          <span className="text-white">Bryan Castañeda</span>
        </div>
        
        {/* Sesión */}
        <div className="flex items-center space-x-2">
          <span className="text-yellow-400">⚫</span>
          <span className="font-semibold text-gray-300">Sesión:</span>
          <span className="text-white">8/12/2025, 11:39:48 p.m.</span>
        </div>
        
        {/* Errores */}
        <div className="flex items-center space-x-4">
          <span className="text-red-500 text-2xl">X</span>
          <span className="font-semibold text-gray-300">Errores:</span>
          <span className="text-white">0</span>
        </div>
        
        {/* Acciones */}
        <div className="flex items-center space-x-4">
          <span className="text-green-500 text-2xl">✅</span>
          <span className="font-semibold text-gray-300">Acciones:</span>
          <span className="text-white">23</span>
        </div>
      </div>
    </header>
  )
}

export default Header
