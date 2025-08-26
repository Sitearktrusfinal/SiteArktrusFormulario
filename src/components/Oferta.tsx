import React from 'react';
import { MessageCircle, Check } from 'lucide-react';

const Oferta = () => {
  const beneficios = [
    "Design exclusivo e personalizado",
    "Hospedagem gratuita vitalícia", 
    "Carregamento ultra rápido",
    "Otimização para conversões",
    "Integrações WhatsApp e redes sociais",
    "Suporte 30 dias gratuito",
    "Responsivo para todos os dispositivos",
    "Sem custos mensais"
  ];

  return (
    <section className="py-12 md:py-20 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="bg-gradient-to-br from-purple-900/50 to-indigo-900/50 border-2 border-purple-400 rounded-3xl p-6 md:p-8 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-purple-400 opacity-20 rounded-full filter blur-2xl"></div>
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-indigo-400 opacity-15 rounded-full filter blur-2xl"></div>
            
            <div className="relative z-10">
              <div className="inline-block bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-2 rounded-full text-sm font-bold mb-6">
                🔥 OFERTA ESPECIAL
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Site Personalizado por apenas
              </h2>
              
              <div className="flex items-center justify-center gap-4 mb-8">
                <span className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
                  R$ 397,00
                </span>
              </div>
              
              <p className="text-lg md:text-xl text-gray-300 mb-6">
                Pagamento único, sem mensalidade e com hospedagem gratuita
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8 text-left">
                {beneficios.map((beneficio, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm md:text-base text-gray-300">{beneficio}</span>
                  </div>
                ))}
              </div>
              
              <a
                href="https://wa.me/5519996058093?text=Olá%20Arktrus!%20Quero%20fechar%20meu%20site%20agora."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl text-white"
              >
                <MessageCircle className="w-6 h-6" />
                Quero criar meu site
              </a>
              
              <p className="text-xs md:text-sm text-gray-400 mt-4">
                💳 Parcelamos em até 12x no cartão • 🚀 Entrega em 48h
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Oferta;