import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Mariana S.",
    text: "Sofria com dores na lombar há anos. A Dra. Amanda não só resolveu meu problema como me ensinou a prevenir. O espaço em Mauá é maravilhoso, um verdadeiro refúgio.",
  },
  {
    name: "Roberto F.",
    text: "Atendimento impecável do início ao fim. A estrutura da clínica é de primeiro mundo e o método de tratamento trouxe resultados já na primeira sessão.",
  },
  {
    name: "Camila T.",
    text: "Profissional extremamente competente. O Pilates Clínico mudou minha postura e qualidade de vida. Recomendo de olhos fechados!",
  }
];

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex justify-center mb-4">
            <div className="flex gap-1 text-accent">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={24} fill="currentColor" />
              ))}
            </div>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal mb-4">
            O que dizem nossos pacientes
          </h2>
          <p className="text-charcoal/60">
            Mais de dezenas de vidas transformadas com nota máxima em satisfação (4.9).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-secondary/40 p-8 rounded-3xl border border-secondary relative"
            >
              <Quote className="text-primary/20 absolute top-6 right-6" size={48} />
              <div className="flex gap-1 text-accent mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-charcoal/80 leading-relaxed mb-6 italic text-sm">
                "{item.text}"
              </p>
              <h4 className="font-heading font-semibold text-charcoal">— {item.name}</h4>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
