import React from 'react';

// Datos de ejemplo para la tabla
const logData = [
  { date: '8/12/2025, 11:39:48 p.m.', ip: '1', module: 'Auth', action: 'Login', details: 'User accepted the terms and conditions and logged in', session: '214' },
  { date: '8/12/2025, 11:39:48 p.m.', ip: '1', module: 'NAVIGATION', action: 'NAVIGATION', details: 'User Castañeda, Bryan N access / module', session: '214' },
  { date: '8/12/2025, 11:39:48 p.m.', ip: '1', module: 'NAVIGATION', action: 'NAVIGATION', details: 'User Castañeda, Bryan N access /Chat module', session: '214' },
  { date: '8/12/2025, 11:39:48 p.m.', ip: '1', module: 'Chat', action: 'GetConversationsAsync', details: 'User Castañeda, Bryan N retrieved 9', session: '214' },
];

const LogTableRow = ({ log }) => (
    <tr className="hover:bg-gray-700 transition">
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{log.date}</td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{log.ip}</td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{log.module}</td>
        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium"
            style={{ color: log.action === 'Login' ? '#34D399' : '#60A5FA' }}> {/* Colores personalizados para acciones */}
            {log.action}
        </td>
        <td className="px-6 py-4 text-sm text-gray-300">{log.details}</td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{log.session}</td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{log.date}</td> {/* La imagen tenía la fecha repetida */}
    </tr>
);


const ActionLogPanel = () => {
  return (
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
            {logData.map((log, index) => (
                <LogTableRow key={index} log={log} />
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
};

export default ActionLogPanel;