import React from 'react'
import ServiceCard from './ServiceCard'

const ServicesSection = () => {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h3 className="text-4xl font-extrabold text-gray-900 text-center mb-4">
                    Nuestros Pilares de Servicio
                </h3>
                <p className="text-xl text-gray-500 text-center mb-16">
                    Experiencia profunda para resultados medibles.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {/* Tarjeta de Impuestos */}
                    <ServiceCard
                        icon="🧾"
                        title="Asesoría Fiscal y Tributaria"
                        description="Estrategias optimizadas para el cumplimiento fiscal, minimización de riesgos y planificación tributaria."
                    />
                    {/* Tarjeta de Consultoría */}
                    <ServiceCard
                        icon="🧠"
                        title="Consultoría Estratégica"
                        description="Transformación de negocios, gestión de riesgos y optimización de procesos operativos y financieros."
                    />
                    {/* Tarjeta de Auditoría */}
                    <ServiceCard
                        icon="⚖️"
                        title="Auditoría y Aseguramiento"
                        description="Servicios de auditoría independiente que aportan credibilidad y transparencia a sus informes financieros."
                    />
                </div>
            </div>
        </section>
    )
}

export default ServicesSection
