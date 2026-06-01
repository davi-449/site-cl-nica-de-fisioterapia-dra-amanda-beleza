import React from 'react';
import { motion } from 'framer-motion';

const services = [
  {
    title: "Reabilitação Avançada",
    desc: "Tratamento focado em recuperação de lesões articulares e musculares, pós-operatório e retorno seguro ao esporte ou atividades diárias.",
    image: "https://image.pollinations.ai/prompt/physiotherapy%20rehabilitation%20modern%20clinic%20equipment%20clean%20luxury%208k?width=600&height=400&nologo=true"
  },
  {
    title: "Liberação Miofascial",
    desc: "Técnica manual profunda para alívio imediato de tensões, melhora da mobilidade e tratamento de dores crônicas.",
    image: "https://image.pollinations.ai/prompt/physiotherapy%20myofascial%20release%20massage%20close%20up%20luxury%20spa%20environment%208k?width=600&height=400&nologo=true"
  },
  {
    title: "Pilates Clínico",
    desc: "Fortalecimento do core, correção postural e flexibilidade com supervisão fisioterapêutica estrita, ideal para tratamento de coluna.",
    image: "https://image.pollinations.ai/prompt/clinical%20pilates%20reformer%20in%20bright%20modern%20studio%20luxury%208k?width=600&height=400&nologo=true"
  }
];

export default function Services() {
  return (
    <section id="servicos" className="py-24 bg-secondary relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold tracking-wider text-sm uppercase mb-4 block">Especialidades</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-charcoal mb-6">
            Excelência em cada movimento.
          </h2>
          <p className="text-charcoal/70 text-lg">
            Protocolos de tratamento baseados em evidências científicas, aplicados em um ambiente de alto padrão para garantir sua máxima recuperação.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-glass hover:shadow-glass-hover transition-all duration-500 border border-white/50"
            >
              <div className="relative h-60 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-charcoal/10 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
              <div className="p-8">
                <h3 className="font-heading text-2xl font-semibold text-charcoal mb-3">{service.title}</h3>
                <p className="text-charcoal/70 leading-relaxed text-sm mb-6">{service.desc}</p>
                <a 
                  href="https://wa.me/5511943905342?text=Olá,%20gostaria%20de%20saber%20mais%20sobre%20o%20tratamento%20de%20Agendar%20Avaliação" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-primary font-semibold text-sm hover:text-primary-dark transition-colors"
                >
                  Agendar este tratamento
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
