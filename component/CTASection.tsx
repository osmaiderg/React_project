import React from 'react'

const CTASection = () => {
    return (
        <section className="bg-blue-900 py-20 text-center text-white">
            <div className="max-w-3xl mx-auto px-4">
                <h3 className="text-4xl font-extrabold mb-4">
                    Es hora de asegurar su futuro financiero
                </h3>
                <p className="text-xl mb-8 opacity-90">
                    Agende una consulta inicial sin compromiso con uno de nuestros expertos.
                </p>
                {/* Botón de alto contraste */}
                <a href="#" className="inline-block bg-white text-blue-900 font-medium py-3 px-10 rounded-xl text-lg shadow-2xl hover:bg-gray-200 transition duration-300 transform hover:scale-105">
                    Agenda tu Consulta Hoy
                </a>
            </div>
        </section>
    )
}

export default CTASection
