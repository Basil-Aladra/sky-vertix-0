import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Process from './components/Process';
import Technologies from './components/Technologies';
import WhyUs from './components/WhyUs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LinkedInPopup from './components/LinkedInPopup';

import { Toaster } from 'react-hot-toast';

function App() {
    return (
        <div className="bg-[#0A0E27] text-white min-h-screen font-sans selection:bg-primary/30">
            <Toaster position="bottom-right" toastOptions={{
                style: {
                    background: 'rgba(15, 23, 42, 0.9)',
                    color: '#fff',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '16px',
                },
            }} />
            <Navbar />
            <LinkedInPopup />
            <main>
                <Hero />
                <About />
                <Services />
                <Process />
                <Technologies />
                <WhyUs />
                <Contact />
            </main>
            <Footer />
        </div>
    );
}

export default App;
