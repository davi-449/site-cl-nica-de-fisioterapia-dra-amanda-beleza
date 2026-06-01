import React from 'react';
import { motion } from 'framer-motion';
import { Award, HeartPulse, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <section id="sobre" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/5] z-10">
              <img 
                src="https://image.pollinations.ai/prompt/professional%20female%20physiotherapist%20in%20modern%20white%20clinic%20smiling%20high%20end%20photography%208k%20portrait?width=800&height=1000&nologo=true" 
                alt="Dra. Amanda Beleza" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <h3 className="text-white font-heading text-2xl font-semibold mb-1">Dra. Amanda Beleza</h3>
                <p className="text-white/80 text-sm">Fisioterapeuta Chefe & Fundadora</p>
              </div>
            </div>
            
            {/* Decorators */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-secondary rounded-full -z-10"></div>
            <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-primary/10 rounded-full blur-2xl -z-10"></div>
            
            {/* Experience Badge */}
            <div className="absolute top-12 -right-8 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50 z-20 hidden md:block">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                  <Award size={20} />
                </div>
                <div>
                  <p className="font-heading font-bold text-charcoal leading-tight">Especialista</p>
                  <p className="text-xs text-charcoal/60">em Reabilitação</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-semibold tracking-wider text-sm uppercase mb-4 block">A Especialista por Trás do Método</span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-charcoal mb-6 leading-tight">
              Sua jornada para uma vida sem dor começa aqui.
            </h2>
            <div className="w-20 h-1 bg-accent rounded-full mb-8"></div>
            
            <p className="text-charcoal/70 text-lg leading-relaxed mb-6">
              Com foco em resultados definitivos e atendimento individualizado, a <strong className="text-charcoal font-medium">Clínica de Fisioterapia - Dra. Amanda Beleza</strong> nasceu com um propósito claro: elevar o padrão de cuidado na região de Mauá.
            </p>
            <p className="text-charcoal/70 text-lg leading-relaxed mb-8">
              Não tratamos apenas sintomas, investigamos a causa raiz. Nosso espaço na Vila Bocaina foi projetado para ser um refúgio de cura, onde tecnologia avançada encontra técnicas manuais precisas.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-secondary/50 border border-secondary">
                <HeartPulse className="text-primary shrink-0" size={24} />
                <div>
                  <h4 className="font-heading font-semibold text-charcoal mb-1">Cuidado Integral</h4>
                  <p className="text-sm text-charcoal/60 leading-relaxed">Avaliação completa considerando seu histórico e estilo de vida.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-secondary/50 border border-secondary">
                <Sparkles className="text-accent shrink-0" size={24} />
                <div>
                  <h4 className="font-heading font-semibold text-charcoal mb-1">Ambiente Premium</h4>
                  <p className="text-sm text-charcoal/60 leading-relaxed">Instalações modernas e acolhedoras para seu total conforto.</p>
                </div>
              </div>
            </div>
            
            <a 
              href="https://wa.me/5511943905342?text=Olá,%20gostaria%20de%20saber%20mais%20sobre%20os%20tratamentos%20da%20Dra.%20Amanda." 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block bg-charcoal text-white px-8 py-4 rounded-full text-base font-semibold hover:bg-primary transition-colors shadow-lg shadow-charcoal/20"
            >
              Falar com a Especialista
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
