import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://image.pollinations.ai/prompt/luxurious%20modern%20physiotherapy%20clinic%20room%20warm%20lighting%20photorealistic%20interior%20design%208k?width=1920&height=1080&nologo=true" 
          alt="Clínica de Fisioterapia Premium" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/80 to-transparent"></div>
        <div className="absolute inset-0 bg-primary/5"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-md border border-white/40 shadow-sm mb-6">
              <div className="flex gap-1 text-accent">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={14} fill="currentColor" />
                ))}
              </div>
              <span className="text-xs font-semibold text-charcoal tracking-wide">4.9/5 • AVALIAÇÃO MÁXIMA EM MAUÁ</span>
            </div>
            
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-charcoal leading-[1.1] mb-6 text-balance">
              Movimento, Saúde e <span className="text-primary italic font-light">Elegância</span>.
            </h1>
            
            <p className="text-lg md:text-xl text-charcoal/80 mb-10 max-w-2xl leading-relaxed font-light">
              Descubra a referência em reabilitação e bem-estar na Vila Bocaina. A Clínica da <strong className="font-semibold">Dra. Amanda Beleza</strong> oferece tratamentos fisioterapêuticos exclusivos, aliando tecnologia de ponta ao toque humano.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="https://wa.me/5511943905342?text=Olá,%20gostaria%20de%20agendar%20uma%20avaliação%20com%20a%20Dra.%20Amanda%20Beleza." 
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-full text-base font-semibold hover:bg-primary-dark transition-all duration-300 shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/40 hover:-translate-y-1"
              >
                Agendar Minha Avaliação VIP
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#sobre" 
                className="flex items-center justify-center bg-white/40 backdrop-blur-md border border-white/60 text-charcoal px-8 py-4 rounded-full text-base font-medium hover:bg-white/60 transition-all duration-300"
              >
                Conhecer a Especialista
              </a>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative gradient blur */}
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-accent/20 rounded-full blur-[128px] pointer-events-none"></div>
    </section>
  );
}
