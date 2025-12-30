import React from 'react'

const Lots = () => {
  return (
    // Contenedor principal: Fondo oscuro general
    <div className="flex flex-col min-h-screen bg-gray-900 text-gray-100">
      
      {/* === 1. BARRA SUPERIOR (HEADER) === */}
      <header className="bg-gray-800 p-4 border-b border-gray-700 shadow-xl">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          
          <div className="flex items-center space-x-8 text-sm">
            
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
        </div>
      </header>

      {/* === 2. CUERPO PRINCIPAL (GRID) === */}
      <div className="flex-grow grid grid-cols-[250px_1fr]">
        
        {/* === A. BARRA LATERAL IZQUIERDA (SIDEBAR) === */}
        <nav className="bg-gray-800 p-4 flex flex-col border-r border-gray-700">
          
          {/* Botón superior azul */}
          <button className="bg-blue-600 text-white p-3 rounded-lg font-semibold mb-6 hover:bg-blue-700 transition">
            ➕ Nueva Conversación
          </button>
          
          {/* Listado de Conversaciones / Historial */}
          <div className="space-y-4">
            <p className="text-sm font-semibold text-gray-400 uppercase">Hoy</p>
            <ul className="space-y-1">
              {['Analiza el archivo...', 'Analiza el archivo...', 'Hola, por favor a...'].map((item, index) => (
                <li key={index} className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-700 cursor-pointer">
                  <span className="text-blue-400">💬</span>
                  <span className="text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
            
            <p className="text-sm font-semibold text-gray-400 uppercase pt-4">Hace 7 días</p>
            <ul className="space-y-1">
              {['Analiza este doc...', 'Analiza este doc...'].map((item, index) => (
                <li key={index} className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-700 cursor-pointer">
                  <span className="text-blue-400">💬</span>
                  <span className="text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Sección de Administración y Datos inferiores */}
          <div className="mt-auto space-y-4 pt-6 border-t border-gray-700">
            <div className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-700 cursor-pointer text-gray-300">
                <span className="text-xl">⚙️</span>
                <span className="font-semibold">Administración</span>
            </div>
            <div className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-700 cursor-pointer text-gray-300">
                <span className="text-xl">❌</span>
                <span className="font-semibold">Cerrar Sesión</span>
            </div>

            <p className="text-xs text-gray-500 pt-2">Último Ingreso: 25/12/2025, 13:14</p>
            <p className="text-xs text-gray-500">IP: 1</p>
            <p className="text-xs text-gray-500">Navegador: Google Chrome</p>
          </div>
        </nav>

        {/* === B. CONTENIDO PRINCIPAL (LOGS Y TABLA DE ACCIONES) === */}
        <main className="p-6 bg-gray-900 overflow-y-auto">
          
          <h2 className="text-2xl font-bold mb-6 text-white border-b border-gray-700 pb-2">Acciones</h2>
          
          {/* Contenedor de la Tabla de Acciones */}
          <div className="bg-gray-800 rounded-lg overflow-x-auto shadow-lg">
            <table className="min-w-full divide-y divide-gray-700">
              
              <thead className="bg-gray-700">
                <tr>
                  {['Fecha', 'Ip', 'Módulo', 'Acción', 'Detalles', 'Sesión', 'Sesión'].map((header) => (
                    <th key={header} className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              
              <tbody className="divide-y divide-gray-700">
                {/* Filas de ejemplo para el Log */}
                <tr className="hover:bg-gray-700 transition">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">8/12/2025, 11:39:48 p.m.</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">1</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">Auth</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-green-400">Login</td>
                  <td className="px-6 py-4 text-sm text-gray-300">User accepted the terms and conditions and logged in</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">214</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">8/12/2025, 11:39:48 p.m.</td>
                </tr>
                <tr className="hover:bg-gray-700 transition">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">8/12/2025, 11:39:48 p.m.</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">1</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">NAVIGATION</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-400">NAVIGATION</td>
                  <td className="px-6 py-4 text-sm text-gray-300">User Castañeda, Bryan N access / module</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">214</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">8/12/2025, 11:39:48 p.m.</td>
                </tr>
                {/* ... más filas de logs ... */}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  )
}

export default Lots
