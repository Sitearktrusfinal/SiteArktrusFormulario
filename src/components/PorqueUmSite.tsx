import React from 'react';
import { Crown, Clock, Search, Zap, Link, TrendingUp } from 'lucide-react';

const PorqueUmSite = () => {
  const beneficios = [
    {
      icon: <Crown className="w-8 h-8 text-purple-400" />,
      title: "Autoridade e Credibilidade",
      description: "Estabeleça autoridade no mercado com presença digital profissional"
    },
    {
      icon: <Clock className="w-8 h-8 text-purple-400" />,
      title: "Vendas 24/7",
      description: "Seu site trabalha para você mesmo quando você está dormindo"
    },
    {
      icon: <Search className="w-8 h-8 text-purple-400" />,
      title: "Otimização SEO",
      description: "Seja encontrado facilmente pelos seus clientes no Google"
    },
    {
      icon: <Zap className="w-8 h-8 text-purple-400" />,
      title: "Velocidade Premium",
      description: "Carregamento ultra rápido mantém os visitantes engajados"
    },
    {
      icon: <Link className="w-8 h-8 text-purple-400" />,
      title: "Integrações Avançadas",
      description: "Conecte com WhatsApp, redes sociais e ferramentas de negócio"
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-purple-400" />,
      title: "Escalabilidade",
      description: "Cresça sem limites com infraestrutura preparada para o futuro"
    }
  ];

  return (
    <section className="py-12 md:py-20 relative bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent mb-6 leading-tight pb-2">
            Por que você deveria ter um site profissional?
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-indigo-600 mx-auto rounded-full mt-2"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start max-w-7xl mx-auto mb-16">
          {/* Benefits Text */}
          <div className="order-1 lg:order-1">
            <div className="mb-8">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
                Transforme sua presença digital em resultados reais
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                Um site profissional é mais que uma vitrine digital, é uma ferramenta estratégica 
                que trabalha 24/7 para o crescimento do seu negócio.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="order-2 lg:order-2">
            <div>
              <img
                src="https://i.ibb.co/kgB07jhL/Imagem-sess-o-de-Por-que-voc-deveria.png"
               alt="Por que ter um site profissional"
                className="w-full h-auto rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>

        {/* Benefits Cards - 2 linhas com 3 cards cada */}
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {beneficios.map((beneficio, index) => (
              <div
                key={index}
                className="group flex flex-col items-center text-center p-6 bg-gradient-to-br from-gray-800/30 to-gray-900/30 border border-purple-500/20 rounded-2xl hover:border-purple-400/50 transition-all duration-300 transform hover:scale-105"
              >
                <div className="flex-shrink-0 p-3 bg-gradient-to-r from-purple-600/20 to-indigo-600/20 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {beneficio.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors duration-300">
                    {beneficio.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {beneficio.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PorqueUmSite;