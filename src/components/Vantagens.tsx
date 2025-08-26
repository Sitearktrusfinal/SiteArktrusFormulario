import React from 'react';
import { Layers, Shield, DollarSign, Coins, Zap, Server } from 'lucide-react';

const Vantagens = () => {
  const vantagens = [
    {
      icon: <Layers className="w-10 h-10 text-purple-400" />,
      title: "Versatilidade",
      description: "Com nossa experiência conseguimos criar praticamente qualquer tipo de site, seja institucional, páginas de vendas, sites de serviços e produtos, entre outros."
    },
    {
      icon: <Shield className="w-10 h-10 text-purple-400" />,
      title: "Suporte garantido",
      description: "Vamos te dar suporte total durante o processo de criação. Se quiser realizar alguma modificação no site no período de 30 dias, fazemos de forma gratuita."
    },
    {
      icon: <Coins className="w-10 h-10 text-purple-400" />,
      title: "Sem custos mensais",
      description: "Você não terá custos mensais fixos, ou seja, a longo prazo economizará muito dinheiro."
    },
    {
      icon: <DollarSign className="w-10 h-10 text-purple-400" />,
      title: "Preço acessível",
      description: "Nosso preço de criação de site é de apenas R$ 397,00 (preço único pago apenas uma vez) e você terá um site personalizado com design inovador e sofisticado."
    },
    {
      icon: <Zap className="w-10 h-10 text-purple-400" />,
      title: "Entrega rápida",
      description: "Nossa entrega é super rápida, e garantimos que conseguimos cumpri-la."
    },
    {
      icon: <Server className="w-10 h-10 text-purple-400" />,
      title: "Flexibilidade de hosting",
      description: "Se o cliente quiser integrar o site em plataforma de hosting própria, enviamos os códigos do site de forma organizada."
    }
  ];

  return (
    <section className="py-12 md:py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent mb-6 leading-tight pb-2">
            Vantagens de criar um site com a Arktrus
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-indigo-600 mx-auto rounded-full mt-2"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {vantagens.map((vantagem, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-purple-500/20 rounded-2xl p-8 hover:border-purple-400/50 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="flex flex-col items-center text-center">
                <div className="p-4 bg-gradient-to-r from-purple-600/20 to-indigo-600/20 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {vantagem.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-300 transition-colors duration-300">
                  {vantagem.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {vantagem.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Vantagens;