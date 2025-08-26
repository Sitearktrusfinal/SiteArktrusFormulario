import React from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';

const ObrigadoPage = () => {
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="py-12 md:py-20 relative min-h-screen flex items-center">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-green-500/30 rounded-3xl p-8 md:p-12">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-white" />
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Obrigado!
            </h1>
            <h2 className="text-xl md:text-2xl font-semibold text-purple-300 mb-6">
              Formulário enviado com sucesso!
            </h2>
            <p className="text-gray-300 mb-8 text-lg leading-relaxed">
              Recebemos suas informações e em breve nossa equipe entrará em contato 
              para dar início ao desenvolvimento do seu site personalizado.
            </p>
            
            <div className="space-y-4 mb-8">
              <p className="text-gray-400">
                <strong className="text-white">Próximos passos:</strong>
              </p>
              <ul className="text-left text-gray-300 space-y-2 max-w-md mx-auto">
                <li>• Análise das suas informações</li>
                <li>• Contato via WhatsApp em até 2 horas</li>
                <li>• Início do desenvolvimento em 24h</li>
                <li>• Entrega do site em até 48h</li>
              </ul>
            </div>
            
            <a
              href="https://wa.me/5519996058093?text=Olá%20Arktrus!%20Acabei%20de%20enviar%20o%20formulário%20de%20criação%20de%20site."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 text-white"
            >
              <MessageCircle className="w-6 h-6" />
              Falar no WhatsApp agora
            </a>
            
            <div className="mt-8 pt-6 border-t border-purple-500/20">
              <p className="text-sm text-gray-400">
                Tem alguma dúvida? Entre em contato conosco pelo WhatsApp!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ObrigadoPage;