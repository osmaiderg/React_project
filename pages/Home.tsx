import React from 'react';
import Header from '../component/Header';
import HeroSection from '../component/HeroSection';
import ServicesSection from '../component/ServicesSection';
import WhyUsSection from '../component/WhyUsSection';
import CTASection from '../component/CTASection';
import Footer from '../component/Footer';

import Sidebar from '../components/commons/Sidebar';


const Home = () => {
    return (

        <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
            <Header />

            <main className="flex-grow">
               
                <HeroSection />
                <ServicesSection /> {/* Nueva sección de servicios */}
                <WhyUsSection />    {/* Sección de confianza/valores */}
                <CTASection />
            </main>

            <Footer />
        </div>
    );
};

export default Home;