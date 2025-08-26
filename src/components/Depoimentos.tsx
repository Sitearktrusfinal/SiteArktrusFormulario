import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const Depoimentos = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const depoimentos = [
    {
      nome: "Carlos Silva",
      empresa: "TechSolutions",
      feedback: "A Arktrus superou todas as minhas expectativas. Site moderno, rápido e com conversões incríveis!",
      rating: 5
    },
    {
      nome: "Ana Rodrigues", 
      empresa: "Boutique Fashion",
      feedback: "Profissionalismo exemplar e resultado fantástico. Recomendo para todos que querem um site de qualidade.",
      rating: 5
    },
    {
      nome: "Pedro Costa",
      empresa: "Consultoria Empresarial", 
      feedback: "Entrega no prazo, design impecável e suporte excepcional. Excelente investimento para meu negócio.",
      rating: 5
    },
    {
      nome: "Maria Santos",
      empresa: "Clínica Médica",
      feedback: "Site profissional que transmite confiança aos pacientes. Aumento significativo nas consultas!",
      rating: 5
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % depoimentos.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [depoimentos.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % depoimentos.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + depoimentos.length) % depoimentos.length);
  };

  return (
    <section id="depoimentos" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent mb-6 leading-tight pb-2">
            O que dizem nossos clientes
          </h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
              ))}
            </div>
            <span className="text-2xl font-bold text-white ml-2">4.9</span>
          </div>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-indigo-600 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="overflow-hidden rounded-3xl">
            <div 
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
            >
              {depoimentos.map((depoimento, index) => (
                <div key={index} className="w-full flex-shrink-0">
                  <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-purple-500/20 rounded-2xl p-8 md:p-12 text-center">
                    <div className="flex justify-center mb-6">
                      {[...Array(depoimento.rating)].map((_, i) => (
                        <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    
                    <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed italic">
                      "{depoimento.feedback}"
                    </p>
                    
                    <div>
                      <h4 className="text-2xl font-bold text-white mb-2">
                        {depoimento.nome}
                      </h4>
                      <p className="text-purple-400 font-medium">
                        {depoimento.empresa}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-gray-800/50 hover:bg-gray-700/50 text-white p-3 rounded-full transition-all duration-300"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-gray-800/50 hover:bg-gray-700/50 text-white p-3 rounded-full transition-all duration-300"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {depoimentos.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentTestimonial === index ? 'bg-purple-400' : 'bg-gray-600'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Depoimentos;