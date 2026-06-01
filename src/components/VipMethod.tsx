import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Diamond, ArrowRight } from 'lucide-react';

export default function VipMethod() {
  return (
    <section id="metodo" className="py-24 relative overflow-hidden bg-charcoal text-white">
      {/* Background elements */}
      <div className="absolute inset-0 z-0 opacity-20">
        <img 
          src="https://image.pollinations.ai/prompt/dark%20luxury%20spa%20texture%20abstract%20minimalist%20background%208k?width=1920&height=1080&nologo=true" 
          alt="Texture" 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-charcoal to-transparent z-10"></div>
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-charcoal to-transparent z-10"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/20 text-accent mb-8 border border-accent/30">
              <Diamond size={32} />
            </div>
            
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance leading-tight">
              O Método <span className="text-accent italic">Amanda Beleza</span>
            </h2>
            
            <p className="text-lg md:text-xl text-white/70 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
              Na Clínica de Fisioterapia - Dra. Amanda Beleza, acreditamos que você merece mais que o básico. Criamos uma experiência de saúde VIP no coração de Mauá.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mb-12">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl"
            >
              <ShieldCheck className="text-accent mb-4" size={32} />
              <h3 className="font-heading text-xl font-semibold mb-3">Atendimento One-to-One</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Atenção 100% focada em você durante toda a sessão. Sem divisões, sem pressa. Um ambiente desenhado para sua privacidade e conforto na Vila Bocaina.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl"
            >
              <Diamond className="text-accent mb-4" size={32} />
              <h3 className="font-heading text-xl font-semibold mb-3">Protocolos Premium</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Técnicas combinadas (Terapias Manuais + Eletroterapia Avançada + Movimento) desenhadas especificamente para o seu quadro clínico, garantindo resultados rápidos.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <a 
              href="https://wa.me/5511943905342?text=Olá,%20quero%20conhecer%20o%20Método%20Amanda%20Beleza." 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-accent text-charcoal px-10 py-5 rounded-full text-lg font-bold hover:bg-white transition-all duration-300 shadow-[0_0_40px_rgba(194,168,120,0.3)] hover:shadow-[0_0_60px_rgba(255,255,255,0.4)] hover:-translate-y-1"
            >
              Experimentar a Diferença
              <ArrowRight size={24} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
