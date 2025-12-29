import React from 'react'

const Footer = () => {
    return (
        <footer className="bg-gray-800 text-gray-300 p-8">
            <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
                <p>&copy; {new Date().getFullYear()} Firma Asesores. Todos los derechos reservados.</p>
                <div className="space-x-4">
                    <a href="#" className="hover:text-white transition duration-300">Política de Privacidad</a>
                    <a href="#" className="hover:text-white transition duration-300">Aviso Legal</a>
                </div>
            </div>
        </footer>
    )
}

export default Footer
