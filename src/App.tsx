import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import VipMethod from './components/VipMethod';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-secondary">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <VipMethod />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default App;
