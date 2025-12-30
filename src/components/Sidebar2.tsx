
const SidebarLink = ({ text, icon, isActive = false }) => (
    <li className={`flex items-center space-x-2 p-2 rounded-lg cursor-pointer transition 
                  ${isActive ? 'bg-gray-700 text-blue-400 font-semibold' : 'hover:bg-gray-700 text-gray-300'}`}>
        <span className="text-blue-400">{icon}</span>
        <span>{text}</span>
    </li>
);

// Componente simple para el Logo (simulando un logo de 40x40px)
const Logo = () => (
    <div className="flex items-center space-x-2 p-2 mb-4">
        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
            L
        </div>
        <span className="text-xl font-bold text-white">Mi App</span>
    </div>
);


const Sidebar2 = () => {
  const historialHoy = ['Analiza el archivo...', 'Analiza el archivo...', 'Hola, por favor a...'];
  const historialPasado = ['Analiza este doc...', 'Analiza este doc...'];

  return (
    <nav className="max-w-4xl mr-auto shadow-lg rounded-2xl px-6 py-3 mt-4  bg-gray-800 p-4 flex justify-start gap-8 border-gray-700">
        
        <div>
            <Logo />

        {/* Botón superior azul */}
        <button className="bg-blue-600 text-white p-3 rounded-lg font-semibold mb-6 hover:bg-blue-700 transition">
            ➕ Nueva Conversación
        </button>
        
        {/* Listado de Conversaciones / Historial */}
        <div className="max-w-5xl space-y-4 overflow-y-auto flex-grow">
            
            <p className="text-sm font-semibold text-gray-400 uppercase">Hoy</p>
            <ul className="space-y-1">
                {historialHoy.map((item, index) => (
                    <SidebarLink key={index} text={item} icon="💬" isActive={index === 0} />
                ))}
            </ul>
            
            <p className="text-sm font-semibold text-gray-400 uppercase pt-4">Hace 7 días</p>
            <ul className="space-y-1">
                {historialPasado.map((item, index) => (
                    <SidebarLink key={index} text={item} icon="💬" />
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

            {/* Logs inferiores */}
            <p className="text-xs text-gray-500 pt-2">Último Ingreso: 25/12/2025, 13:14</p>
            <p className="text-xs text-gray-500">IP: 1</p>
            <p className="text-xs text-gray-500">Navegador: Google Chrome</p>
        </div>
        </div>
    </nav>
  );
};

export default Sidebar2;