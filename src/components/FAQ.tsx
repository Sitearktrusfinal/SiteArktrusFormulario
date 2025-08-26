import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Qual é o prazo de entrega do meu site?",
      answer: "Garantimos a entrega do seu site em 48 horas após a aprovação da prévia e pagamento de 50% do valor. Nossa equipe experiente trabalha com agilidade sem comprometer a qualidade."
    },
    {
      question: "O design do site é exclusivo para mim?",
      answer: "Sim, absolutamente! Cada site é criado do zero, totalmente personalizado para sua marca e necessidades específicas. Não utilizamos templates prontos, garantindo um design único e diferenciado."
    },
    {
      question: "Existem custos mensais ou anuais após a entrega?",
      answer: "Não! O preço de R$ 2.497 é um pagamento único. Oferecemos hosting gratuito vitalício através de nossas parcerias com Netlify e Vercel, sem taxas mensais de manutenção."
    },
    {
      question: "Posso usar meu próprio hosting?",
      answer: "Sim, oferecemos total flexibilidade. Se preferir integrar o site em sua plataforma de hosting própria, enviamos todos os códigos organizados para fácil implementação."
    },
    {
      question: "O site terá integrações com WhatsApp e redes sociais?",
      answer: "Sim! Incluímos integrações com WhatsApp, redes sociais e outras ferramentas essenciais para seu negócio. Tudo configurado e pronto para usar desde o primeiro dia."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-12 md:py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent mb-6 leading-tight pb-2">
            Perguntas Frequentes
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-indigo-600 mx-auto rounded-full mt-2"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="mb-4 bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-purple-500/20 rounded-xl overflow-hidden hover:border-purple-400/50 transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-4 md:p-6 text-left flex items-center justify-between hover:bg-gray-800/30 transition-colors duration-300"
              >
                <h3 className="text-lg md:text-xl font-bold text-white pr-4">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0 text-purple-400">
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </div>
              </button>
              
              {openIndex === index && (
                <div className="px-4 md:px-6 pb-4 md:pb-6">
                  <div className="border-t border-purple-500/20 pt-4">
                    <p className="text-gray-300 text-base md:text-lg leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;