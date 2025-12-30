import React from 'react'
import Header from './Header'
import Sidebar from './Sidebar2'
import ActionLogPanel from './ActionLogPanel'

const LogLayout = () => {
  return (
    // Contenedor principal: Flexbox vertical para apilar Header y Cuerpo
    <div className="flex flex-col min-h-screen bg-gray-900 text-gray-100">
      
      {/* 1. Barra Superior (Header) */}
      <Header />
      
      {/* 2. Cuerpo Principal: Usa Grid para Sidebar y Contenido */}
      {/* grid-cols-[250px_1fr] define la barra lateral de 250px y el contenido flexible */}
      <div className="flex-grow grid grid-cols-[250px_1fr]">
        
        {/* Componente de Navegación Lateral */}
        <Sidebar />
        
        {/* Componente del Contenido Principal */}
        <ActionLogPanel />

      </div>
    </div>
  )
}

export default LogLayout
