import React from 'react';
import { MessageCircle, Eye, CreditCard, CheckCircle2 } from 'lucide-react';

const Processo = () => {
  const processos = [
    {
      step: "01",
      icon: <MessageCircle className="w-10 h-10 text-purple-400" />,
      title: "Conversa via WhatsApp",
      description: "Vamos conversar via WhatsApp para entender melhor sobre sua empresa ou serviço e coletar algumas informações iniciais."
    },
    {
      step: "02",
      icon: <Eye className="w-10 h-10 text-purple-400" />,
      title: "Envio de formulário",
      description: "Vamos te enviar um breve formulário para salvarmos as informações principais do seu site (como telefone, endereço, email, entre outros)."
    },
    {
      step: "03",
      icon: <CreditCard className="w-10 h-10 text-purple-400" />,
      title: "Início do projeto",
      description: "Após a realização do pagamento de 50%, vamos dar início à criação do seu site de forma totalmente personalizada."
    },
    {
      step: "04",
      icon: <CheckCircle2 className="w-10 h-10 text-purple-400" />,
      title: "Entrega em 48 horas e 50% final",
      description: "Entregamos o site finalizado em até 48 horas, e somente após a aprovação o cliente realiza os 50% restantes."
    }
  ];

  return (
    <section className="py-12 md:py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent mb-6 leading-tight pb-2">
            Como funciona o processo?
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-indigo-600 mx-auto rounded-full mt-2"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          {processos.map((processo, index) => (
            <div key={index} className="relative">
              {/* Connector Line */}
              {index < processos.length - 1 && (
                <div className="absolute left-6 md:left-8 top-28 w-0.5 h-16 bg-gradient-to-b from-purple-500 to-indigo-500 z-0"></div>
              )}
              
              <div className="relative flex items-start gap-6 md:gap-12 mb-16 z-10">
                <div className="flex-shrink-0 flex flex-col items-center">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full flex items-center justify-center mb-2 shadow-lg relative z-10">
                    {processo.icon}
                  </div>
                  <span className="text-2xl md:text-3xl font-bold text-purple-400">
                    {processo.step}
                  </span>
                </div>
                
                <div className="flex-1 bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-purple-500/20 rounded-2xl p-6 md:p-8 hover:border-purple-400/50 transition-all duration-300 transform hover:scale-105">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    {processo.title}
                  </h3>
                  <p className="text-gray-300 text-lg leading-relaxed">
                    {processo.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://wa.me/5519996058093?text=Olá%20Arktrus!%20Quero%20iniciar%20o%20processo%20do%20meu%20site."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
          >
            <MessageCircle className="w-6 h-6" />
            Começar agora pelo WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default Processo;