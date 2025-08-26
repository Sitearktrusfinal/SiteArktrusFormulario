import React from 'react';

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative py-12 md:py-20 border-t border-purple-500/20">
      {/* Background with large Arktrus text */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 opacity-5">
          <span className="text-[20rem] md:text-[30rem] font-black text-white" style={{
            WebkitTextStroke: '2px rgba(147, 51, 234, 0.3)',
            color: 'transparent'
          }}>
            ARKTRUS
          </span>
        </div>
        {/* Glow effects */}
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-purple-600 opacity-10 rounded-full filter blur-3xl"></div>
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-indigo-600 opacity-8 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Logo and Description */}
          <div className="md:col-span-1">
            <img 
              src="https://i.ibb.co/5xLNWQwF/Logo-pequena-site.png" 
              alt="Arktrus" 
              className="h-8 w-auto mb-6"
            />
            <p className="text-gray-300 leading-relaxed mb-6">
              Criamos sites rápidos, sofisticados e otimizados para negócios em mais de 7 países.
            </p>
            <div className="flex gap-4">
              <a
                href="https://wa.me/5519996058093?text=Olá%20Arktrus!%20Tenho%20interesse%20em%20criar%20meu%20site%20profissional."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 px-6 py-2 rounded-xl font-medium transition-all duration-300 transform hover:scale-105"
              >
                Falar no WhatsApp
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6">Navegação</h4>
            <nav className="space-y-4">
              <button onClick={() => scrollToSection('inicio')} className="block text-gray-300 hover:text-purple-400 transition-colors">
                Início
              </button>
              <button onClick={() => scrollToSection('diferenciais')} className="block text-gray-300 hover:text-purple-400 transition-colors">
                Serviços
              </button>
              <button onClick={() => scrollToSection('portfolio')} className="block text-gray-300 hover:text-purple-400 transition-colors">
                Portfólio
              </button>
              <button onClick={() => scrollToSection('depoimentos')} className="block text-gray-300 hover:text-purple-400 transition-colors">
                Depoimentos
              </button>
              <button onClick={() => scrollToSection('contato')} className="block text-gray-300 hover:text-purple-400 transition-colors">
                Contato
              </button>
            </nav>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6">Informações</h4>
            <nav className="space-y-4">
              <a href="#" className="block text-gray-300 hover:text-purple-400 transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="block text-gray-300 hover:text-purple-400 transition-colors">
                Termos de Uso
              </a>
              <div className="pt-4">
                <p className="text-gray-400 text-sm">
                  <strong>Entrega:</strong> Até 48 horas
                </p>
                <p className="text-gray-400 text-sm">
                  <strong>Suporte:</strong> 30 dias gratuito
                </p>
                <p className="text-gray-400 text-sm">
                  <strong>Hosting:</strong> Gratuito vitalício
                </p>
              </div>
            </nav>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-purple-500/20 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 Arktrus. Todos os direitos reservados. • Sites profissionais que convertem.
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Desenvolvido com tecnologia de ponta para máxima performance e conversão.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;