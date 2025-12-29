import React from 'react';
import Header from '../component/Header';
import HeroSection from '../component/HeroSection';

const HomeView = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* 1. Barra de Navegación (Header) */}
      <Header />
      
      {/* 2. Sección Principal (Hero Section) */}
      <main className="flex-grow">
        <HeroSection />
        
        {/* 3. Sección de Características (Features) */}
        <FeaturesSection />
        
        {/* 4. Sección de Llamada a la Acción (CTA) */}
        <CTASection />
      </main>
      
      {/* 5. Pie de Página (Footer) */}
      <Footer />
    </div>
  );
};






// ... Definir FeaturesSection, CTASection, y Footer de manera similar

const FeaturesSection = () => (
    <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-3xl font-extrabold text-gray-900 text-center mb-12">
                Potencia tu flujo de trabajo
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Feature Card 1 */}
                <div className="text-center p-6 border rounded-xl shadow-sm hover:shadow-lg transition duration-300">
                    <div className="text-indigo-600 text-4xl mb-4">⚙️</div>
                    <h4 className="text-xl font-bold mb-2">Fácil Configuración</h4>
                    <p className="text-gray-500">Comienza a trabajar en minutos con nuestra interfaz intuitiva.</p>
                </div>
                {/* Feature Card 2 */}
                <div className="text-center p-6 border rounded-xl shadow-sm hover:shadow-lg transition duration-300">
                    <div className="text-indigo-600 text-4xl mb-4">⚡</div>
                    <h4 className="text-xl font-bold mb-2">Rendimiento Extremo</h4>
                    <p className="text-gray-500">Optimizado para la velocidad y la mejor experiencia de usuario.</p>
                </div>
                {/* Feature Card 3 */}
                <div className="text-center p-6 border rounded-xl shadow-sm hover:shadow-lg transition duration-300">
                    <div className="text-indigo-600 text-4xl mb-4">📱</div>
                    <h4 className="text-xl font-bold mb-2">Diseño Responsivo</h4>
                    <p className="text-gray-500">Funciona perfectamente en cualquier dispositivo y tamaño de pantalla.</p>
                </div>
            </div>
        </div>
    </section>
);

const CTASection = () => (
    <section className="bg-indigo-600 py-20 text-center text-white">
        <div className="max-w-3xl mx-auto px-4">
            <h3 className="text-4xl font-extrabold mb-4">¿Listo para Empezar?</h3>
            <p className="text-xl mb-8 opacity-90">
                Únete a miles de usuarios satisfechos y lleva tu proyecto al siguiente nivel hoy mismo.
            </p>
            <a href="#" className="inline-block bg-white text-indigo-600 font-medium py-3 px-10 rounded-xl text-lg shadow-2xl hover:bg-indigo-50 transition duration-300">
                ¡Empieza Ahora!
            </a>
        </div>
    </section>
);

const Footer = () => (
  <footer className="bg-gray-800 text-white p-8 mt-auto">
    <div className="max-w-7xl mx-auto text-center">
      <p>&copy; {new Date().getFullYear()} Mi Empresa. Todos los derechos reservados.</p>
    </div>
  </footer>
);


export default HomeView;