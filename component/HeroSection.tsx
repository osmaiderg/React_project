import React from 'react'

const HeroSection = () => {
    return (

        <section className="bg-gray-50 py-32 text-center border-b-4 border-blue-700/50">
            <div className="max-w-5xl mx-auto px-4">
                <p className="text-lg font-semibold text-blue-600 mb-3 uppercase tracking-widest">
                    Impuestos, Consultoría y Auditoría
                </p>
                <h2 className="text-6xl font-extrabold tracking-tight text-gray-900 leading-tight">
                    Navegue la <span className="text-blue-800">Complejidad Financiera</span> con Confianza
                </h2>
                <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
                    Ofrecemos soluciones expertas y personalizadas para asegurar el cumplimiento normativo y optimizar la gestión de recursos de su empresa.
                </p>
                <div className="mt-12 flex justify-center space-x-6">
                    <a href="#" className="inline-block bg-blue-700 text-white font-semibold py-3 px-10 rounded-xl text-lg shadow-xl hover:bg-blue-800 transition duration-300">
                        Solicitar Consulta
                    </a>
                    <a href="#" className="inline-block bg-white text-blue-700 border-2 border-blue-700 font-semibold py-3 px-10 rounded-xl text-lg hover:bg-blue-50 transition duration-300">
                        Nuestros Casos de Éxito
                    </a>
                </div>
            </div>
        </section>
    );

}

export default HeroSection
