import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Sobre a Dra.', href: '#sobre' },
    { name: 'Especialidades', href: '#servicos' },
    { name: 'O Método', href: '#metodo' },
    { name: 'Depoimentos', href: '#depoimentos' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4' : 'py-6'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between rounded-2xl px-6 py-4 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-xl shadow-glass border border-white/20' : 'bg-transparent'}`}>
          
          <a href="#home" className="flex items-center gap-2 z-10">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-heading font-bold text-xl shadow-lg">
              AB
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-semibold text-charcoal leading-none text-lg tracking-tight">Dra. Amanda Beleza</span>
              <span className="text-primary text-xs font-medium tracking-widest uppercase">Fisioterapia Premium</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-sm font-medium text-charcoal/80 hover:text-primary transition-colors">
                {link.name}
              </a>
            ))}
            <a 
              href="https://wa.me/5511943905342?text=Olá,%20gostaria%20de%20agendar%20uma%20avaliação%20com%20a%20Dra.%20Amanda%20Beleza." 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-charcoal text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-primary transition-colors shadow-lg shadow-charcoal/20"
            >
              Agendar Avaliação
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-charcoal z-10"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className={`fixed inset-0 bg-secondary/95 backdrop-blur-3xl z-0 transition-transform duration-500 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} md:hidden flex flex-col items-center justify-center gap-8`}>
        {navLinks.map((link) => (
          <a 
            key={link.name} 
            href={link.href} 
            onClick={() => setIsMenuOpen(false)}
            className="font-heading text-2xl font-medium text-charcoal hover:text-primary transition-colors"
          >
            {link.name}
          </a>
        ))}
        <a 
          href="https://wa.me/5511943905342?text=Olá,%20gostaria%20de%20agendar%20uma%20avaliação%20com%20a%20Dra.%20Amanda%20Beleza." 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-primary text-white px-8 py-4 rounded-full text-lg font-semibold shadow-xl shadow-primary/30 mt-4"
        >
          Agendar Avaliação
        </a>
      </div>
    </header>
  );
}
