import React from 'react';
import { Instagram, MapPin, Phone, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-secondary pt-20 pb-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-charcoal font-heading font-bold text-2xl">
                AB
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-semibold text-white leading-none text-xl tracking-tight">Dra. Amanda Beleza</span>
                <span className="text-accent text-sm font-medium tracking-widest uppercase">Fisioterapia Premium</span>
              </div>
            </div>
            <p className="text-secondary/70 text-sm leading-relaxed mb-6">
              Elevando o padrão da fisioterapia em Mauá. Tratamentos personalizados, tecnologia de ponta e cuidado integral para sua saúde e bem-estar.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-charcoal transition-all duration-300">
                <Instagram size={20} />
              </a>
              <a href="https://wa.me/5511943905342" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-charcoal transition-all duration-300">
                <Phone size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-white text-lg mb-6">Navegação</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-secondary/70 hover:text-accent transition-colors text-sm">Início</a></li>
              <li><a href="#sobre" className="text-secondary/70 hover:text-accent transition-colors text-sm">Sobre a Dra. Amanda</a></li>
              <li><a href="#servicos" className="text-secondary/70 hover:text-accent transition-colors text-sm">Especialidades</a></li>
              <li><a href="#metodo" className="text-secondary/70 hover:text-accent transition-colors text-sm">O Método Exclusivo</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2">
            <h4 className="font-heading font-semibold text-white text-lg mb-6">Contato & Localização</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="text-accent shrink-0 mt-1" size={20} />
                  <p className="text-secondary/70 text-sm leading-relaxed">
                    R. Manoel Pedro Júnior, 323 - Sala 76<br />
                    Vila Bocaina, Mauá - SP<br />
                    09310-720
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="text-accent shrink-0" size={20} />
                  <p className="text-secondary/70 text-sm">(11) 94390-5342</p>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="text-accent shrink-0 mt-1" size={20} />
                  <p className="text-secondary/70 text-sm leading-relaxed">
                    Segunda a Sexta: 08h às 20h<br />
                    Sábado: 08h às 13h
                  </p>
                </div>
              </div>
              
              {/* Map embedded */}
              <div className="rounded-xl overflow-hidden shadow-2xl border border-white/10 bg-white/5 p-1">
                <iframe 
                  className="w-full h-32 md:h-full min-h-[160px] rounded-lg border-0" 
                  loading="lazy" 
                  allowFullScreen 
                  src="https://maps.google.com/maps?q=-23.669119,-46.45459&z=15&output=embed"
                  title="Localização Clínica Dra. Amanda Beleza"
                ></iframe>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-secondary/50 text-xs">
            &copy; {new Date().getFullYear()} Clínica de Fisioterapia - Dra. Amanda Beleza. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-2 text-secondary/50 text-xs">
            <span>Desenvolvido com padrão de excelência.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
