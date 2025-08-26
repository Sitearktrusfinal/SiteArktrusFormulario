import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Diferenciais from './components/Diferenciais';
import Processo from './components/Processo';
import Vantagens from './components/Vantagens';
import Portfolio from './components/Portfolio';
import PorqueUmSite from './components/PorqueUmSite';
import Depoimentos from './components/Depoimentos';
import FAQ from './components/FAQ';
import Oferta from './components/Oferta';
import ContatoForm from './components/ContatoForm';
import Footer from './components/Footer';
import FormularioPage from './pages/FormularioPage';
import ObrigadoPage from './pages/ObrigadoPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900 text-white overflow-x-hidden">
        {/* Background Effects */}
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-purple-600 opacity-20 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute top-1/2 right-0 w-80 h-80 bg-indigo-600 opacity-15 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-violet-600 opacity-10 rounded-full filter blur-3xl animate-pulse delay-2000"></div>
        </div>
        
        {/* Main Content */}
        <div className="relative z-10">
          <Header />
          <Routes>
            <Route path="/" element={
              <>
                <Hero />
                <Diferenciais />
                <Processo />
                <Vantagens />
                <Portfolio />
                <PorqueUmSite />
                <Depoimentos />
                <FAQ />
                <Oferta />
                <ContatoForm />
              </>
            } />
            <Route path="/formulario" element={<FormularioPage />} />
            <Route path="/obrigado" element={<ObrigadoPage />} />
          </Routes>
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;