import React from 'react';
import { Server, Zap, CreditCard, Clock } from 'lucide-react';

const Diferenciais = () => {
  const diferenciais = [
    {
      icon: <Server className="w-12 h-12 text-purple-400" />,
      title: "Hospedagem gratuita",
      description: "Temos parceria com dois dos melhores serviços de hospedagem do mundo (Netlify e Vercel) e nossos clientes não pagam hospedagem. Oferecemos hospedagem vitalícia gratuita ao fazer o site conosco."
    },
    {
      icon: <Zap className="w-12 h-12 text-purple-400" />,
      title: "Sites super rápidos e otimizados",
      description: "Criamos sites incríveis com carregamento otimizado de até 1 segundo. Um site com carregamento rápido impulsiona seu negócio a obter mais visitantes."
    },
    {
      icon: <CreditCard className="w-12 h-12 text-purple-400" />,
      title: "Não cobramos taxa de manutenção",
      description: "Entregamos os sites prontos e otimizados, totalmente personalizados e sem taxas de manutenção mensais."
    },
    {
      icon: <Clock className="w-12 h-12 text-purple-400" />,
      title: "Entrega do site finalizado em 48 horas",
      description: "Temos uma equipe com mais de 5 anos de experiência pronta para fazer seu site em apenas 2 dias, mantendo uma qualidade muito acima da média do mercado."
    }
  ];

  return (
    <section id="diferenciais" className="py-12 md:py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent mb-6 leading-tight pb-2">
            Nossos Diferenciais
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-indigo-600 mx-auto rounded-full mt-2"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {diferenciais.map((diferencial, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-purple-500/20 rounded-3xl p-8 hover:border-purple-400/50 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 p-3 bg-gradient-to-r from-purple-600/20 to-indigo-600/20 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                  {diferencial.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-300 transition-colors duration-300">
                    {diferencial.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {diferencial.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Diferenciais;