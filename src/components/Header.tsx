import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-gray-900/90 backdrop-blur-lg border-b border-purple-500/20' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-6 py-3 md:py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <img 
              src="https://i.ibb.co/5xLNWQwF/Logo-pequena-site.png" 
              alt="Arktrus" 
              className="h-6 w-auto"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {location.pathname === '/' ? (
              <>
                <button onClick={() => scrollToSection('inicio')} className="text-gray-300 hover:text-purple-400 transition-colors">Início</button>
                <button onClick={() => scrollToSection('diferenciais')} className="text-gray-300 hover:text-purple-400 transition-colors">Serviços</button>
                <button onClick={() => scrollToSection('portfolio')} className="text-gray-300 hover:text-purple-400 transition-colors">Portfólio</button>
                <button onClick={() => scrollToSection('depoimentos')} className="text-gray-300 hover:text-purple-400 transition-colors">Depoimentos</button>
                <button onClick={() => scrollToSection('contato')} className="text-gray-300 hover:text-purple-400 transition-colors">Contato</button>
              </>
            ) : (
              <>
                <a href="/#inicio" className="text-gray-300 hover:text-purple-400 transition-colors">Início</a>
                <a href="/#diferenciais" className="text-gray-300 hover:text-purple-400 transition-colors">Serviços</a>
                <a href="/#portfolio" className="text-gray-300 hover:text-purple-400 transition-colors">Portfólio</a>
                <a href="/#depoimentos" className="text-gray-300 hover:text-purple-400 transition-colors">Depoimentos</a>
                <a href="/#contato" className="text-gray-300 hover:text-purple-400 transition-colors">Contato</a>
              </>
            )}
            <Link to="/formulario" className="text-gray-300 hover:text-purple-400 transition-colors">Formulário</Link>
          </nav>

          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="https://wa.me/5519996058093?text=Olá%20Arktrus!%20Tenho%20interesse%20em%20criar%20meu%20site%20profissional."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 px-6 py-2 rounded-xl font-medium transition-all duration-300 transform hover:scale-105"
            >
              Falar no WhatsApp
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-purple-500/20">
            <nav className="flex flex-col space-y-4 pt-4">
              {location.pathname === '/' ? (
                <>
                  <button onClick={() => scrollToSection('inicio')} className="text-gray-300 hover:text-purple-400 transition-colors text-left">Início</button>
                  <button onClick={() => scrollToSection('diferenciais')} className="text-gray-300 hover:text-purple-400 transition-colors text-left">Serviços</button>
                  <button onClick={() => scrollToSection('portfolio')} className="text-gray-300 hover:text-purple-400 transition-colors text-left">Portfólio</button>
                  <button onClick={() => scrollToSection('depoimentos')} className="text-gray-300 hover:text-purple-400 transition-colors text-left">Depoimentos</button>
                  <button onClick={() => scrollToSection('contato')} className="text-gray-300 hover:text-purple-400 transition-colors text-left">Contato</button>
                </>
              ) : (
                <>
                  <a href="/#inicio" className="text-gray-300 hover:text-purple-400 transition-colors text-left" onClick={() => setIsMobileMenuOpen(false)}>Início</a>
                  <a href="/#diferenciais" className="text-gray-300 hover:text-purple-400 transition-colors text-left" onClick={() => setIsMobileMenuOpen(false)}>Serviços</a>
                  <a href="/#portfolio" className="text-gray-300 hover:text-purple-400 transition-colors text-left" onClick={() => setIsMobileMenuOpen(false)}>Portfólio</a>
                  <a href="/#depoimentos" className="text-gray-300 hover:text-purple-400 transition-colors text-left" onClick={() => setIsMobileMenuOpen(false)}>Depoimentos</a>
                  <a href="/#contato" className="text-gray-300 hover:text-purple-400 transition-colors text-left" onClick={() => setIsMobileMenuOpen(false)}>Contato</a>
                </>
              )}
              <Link to="/formulario" className="text-gray-300 hover:text-purple-400 transition-colors text-left" onClick={() => setIsMobileMenuOpen(false)}>Formulário</Link>
              <a
                href="https://wa.me/5519996058093?text=Olá%20Arktrus!%20Tenho%20interesse%20em%20criar%20meu%20site%20profissional."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 px-6 py-2 rounded-xl font-medium transition-all duration-300 text-center mt-4"
              >
                Falar no WhatsApp
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;