import React from 'react'

const WhyUsSection = () => {
    return (
        <section className="py-20 bg-gray-100">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                    <h3 className="text-4xl font-extrabold text-gray-900 mb-6">
                        ¿Por qué elegir nuestra Firma?
                    </h3>
                    <p className="text-xl text-gray-600 mb-8">
                        La experiencia, la ética y el compromiso con el éxito de nuestros clientes nos distinguen.
                    </p>
                    <a href="#" className="text-blue-700 font-semibold hover:text-blue-900 transition duration-300 flex items-center">
                        Conozca a Nuestro Equipo de Socios
                        <span className="ml-2">→</span>
                    </a>
                </div>

                <div className="space-y-6">
                    {/* Beneficio 1 */}
                    <div className="flex items-start">
                        <div className="text-2xl text-blue-700 mr-4">✅</div>
                        <div>
                            <h4 className="font-bold text-xl text-gray-800">Experiencia Certificada</h4>
                            <p className="text-gray-600">Décadas de experiencia en mercados nacionales e internacionales.</p>
                        </div>
                    </div>
                    {/* Beneficio 2 */}
                    <div className="flex items-start">
                        <div className="text-2xl text-blue-700 mr-4">📊</div>
                        <div>
                            <h4 className="font-bold text-xl text-gray-800">Visión Estratégica</h4>
                            <p className="text-gray-600">Convertimos datos complejos en decisiones de negocio claras.</p>
                        </div>
                    </div>
                    {/* Beneficio 3 */}
                    <div className="flex items-start">
                        <div className="text-2xl text-blue-700 mr-4">🤝</div>
                        <div>
                            <h4 className="font-bold text-xl text-gray-800">Relaciones Duraderas</h4>
                            <p className="text-gray-600">Trabajamos como su socio de confianza, no solo como proveedor.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default WhyUsSection
