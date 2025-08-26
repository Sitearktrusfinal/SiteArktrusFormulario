import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, Eye } from 'lucide-react';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const images = [
    "https://i.ibb.co/qYZS8xdv/Imagem-1-principal.png",
    "https://i.ibb.co/kswF58MW/Imagem-2-principal.png", 
    "https://i.ibb.co/ksbcgXSH/Imagem-3-principal.png"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [images.length]);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center pt-24 md:pt-32">
      <div className="container mx-auto px-6 text-center">
        {/* Hero Content */}
        <div className="max-w-4xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent mb-6 animate-fade-in">
            Criamos Experiências Digitais que Inspiram e Convertem
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 mb-12 leading-relaxed animate-fade-in-delay">
            Somos especialistas na criação de sites modernos, rápidos e otimizados. 
            Trabalhamos em mais de 7 países, oferecendo design sofisticado e performance 
            de alto nível para negócios que querem crescer.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <a
              href="https://wa.me/5519996058093?text=Olá%20Arktrus!%20Tenho%20interesse%20em%20criar%20meu%20site%20profissional."
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
            >
              <MessageCircle className="w-6 h-6 group-hover:animate-bounce" />
              Falar no WhatsApp
            </a>
            
            <button
              onClick={() => scrollToSection('portfolio')}
              className="group inline-flex items-center justify-center gap-3 bg-gray-800/50 border border-purple-500/30 hover:border-purple-400 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105"
            >
              <Eye className="w-6 h-6 group-hover:animate-pulse" />
              Ver Portfólio
            </button>
          </div>
        </div>

        {/* Desktop Layout - 3 images side by side */}
        <div className="relative max-w-6xl mx-auto mb-12">
          <div className="hidden md:grid grid-cols-3 gap-6">
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <img
                src={images[0]}
                alt="Portfolio Arktrus 1"
                className="w-full h-auto object-cover"
              />
            </div>
            
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <img
                src={images[1]}
                alt="Portfolio Arktrus 2"
                className="w-full h-auto object-cover"
              />
            </div>
            
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <img
                src={images[2]}
                alt="Portfolio Arktrus 3"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>

        {/* Mobile Layout - Carousel */}
        <div className="relative max-w-4xl mx-auto mb-12 md:hidden">
          <div className="relative overflow-hidden rounded-2xl shadow-xl">
            <div 
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {images.map((image, index) => (
                <div key={index} className="w-full flex-shrink-0">
                  <img
                    src={image}
                    alt={`Portfolio Arktrus ${index + 1}`}
                    className="w-full h-auto object-cover"
                  />
                </div>
              ))}
            </div>
            
            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-300"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-300"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            
            {/* Dots Indicator */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    currentSlide === index ? 'bg-purple-400' : 'bg-gray-500'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Mini Seals */}
        <div className="flex flex-wrap justify-center gap-8 text-gray-400 text-sm md:text-base">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
            <span>+7 países atendidos</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
            <span>Entrega em 48h</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
            <span>Sem mensalidade</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;