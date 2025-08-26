import React, { useState } from 'react';
import { Send } from 'lucide-react';

const FormularioPage = () => {
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    try {
      const response = await fetch('https://formspree.io/f/mzzabrvd', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  const getStatusMessage = () => {
    switch (status) {
      case 'submitting':
        return <div className="text-blue-400 text-center mb-4">Enviando...</div>;
      case 'success':
        return <div className="text-green-400 text-center mb-4">Enviado com sucesso!</div>;
      case 'error':
        return <div className="text-red-400 text-center mb-4">Erro ao enviar, tente novamente.</div>;
      default:
        return null;
    }
  };

  return (
    <section className="py-12 md:py-20 relative min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 pt-20">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent mb-6 leading-tight pb-2">
            Formulário de Criação de Site
          </h1>
          <p className="text-xl text-gray-300 mb-6">
            Preencha as informações abaixo para criarmos seu site personalizado
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-indigo-600 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-3xl mx-auto">
          <form 
            method="POST" 
            action="https://formspree.io/f/mzzabrvd" 
            acceptCharset="UTF-8"
            onSubmit={handleSubmit}
            className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-purple-500/20 rounded-3xl p-8 md:p-12"
          >
            {/* Campos ocultos */}
            <input type="hidden" name="_subject" value="Novo formulário de criação de site - Arktrus" />
            <input type="hidden" name="_redirect" value="/obrigado" />
            
            {/* Honeypot anti-spam */}
            <div style={{ display: 'none' }}>
              <input type="text" name="_gotcha" />
            </div>

            {/* Status message */}
            {getStatusMessage()}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="empresa" className="block text-white font-medium mb-2">
                  Nome da sua empresa *
                </label>
                <input
                  type="text"
                  id="empresa"
                  name="empresa"
                  required
                  className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:shadow-[0_0_10px_rgba(147,51,234,0.3)] transition-all duration-300"
                  placeholder="Nome da empresa"
                />
              </div>
              
              <div>
                <label htmlFor="atuacao" className="block text-white font-medium mb-2">
                  Área de atuação
                </label>
                <input
                  type="text"
                  id="atuacao"
                  name="atuacao"
                  className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:shadow-[0_0_10px_rgba(147,51,234,0.3)] transition-all duration-300"
                  placeholder="Ex: Consultoria, E-commerce, Saúde"
                />
              </div>
            </div>

            <div className="mb-6">
              <label htmlFor="cores" className="block text-white font-medium mb-2">
                Quais cores gostaria que usássemos em seu site?
              </label>
              <input
                type="text"
                id="cores"
                name="cores"
                className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:shadow-[0_0_10px_rgba(147,51,234,0.3)] transition-all duration-300"
                placeholder="Ex: Azul e branco, Verde e dourado, Cores da marca"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="email" className="block text-white font-medium mb-2">
                  Qual será seu e-mail para inserirmos no site? *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:shadow-[0_0_10px_rgba(147,51,234,0.3)] transition-all duration-300"
                  placeholder="contato@empresa.com"
                />
              </div>
              
              <div>
                <label htmlFor="telefone" className="block text-white font-medium mb-2">
                  Qual o número de contato que irá no site?
                </label>
                <input
                  type="text"
                  id="telefone"
                  name="telefone"
                  className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:shadow-[0_0_10px_rgba(147,51,234,0.3)] transition-all duration-300"
                  placeholder="(11) 99999-9999"
                />
              </div>
            </div>

            <div className="mb-6">
              <label htmlFor="redes" className="block text-white font-medium mb-2">
                Instagram e Facebook (caso tenha)
              </label>
              <input
                type="text"
                id="redes"
                name="redes"
                className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:shadow-[0_0_10px_rgba(147,51,234,0.3)] transition-all duration-300"
                placeholder="@instagram, facebook.com/pagina"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="endereco" className="block text-white font-medium mb-2">
                Endereço da sua empresa
              </label>
              <input
                type="text"
                id="endereco"
                name="endereco"
                className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:shadow-[0_0_10px_rgba(147,51,234,0.3)] transition-all duration-300"
                placeholder="Rua, número, bairro, cidade - estado"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="beneficios" className="block text-white font-medium mb-2">
                Benefícios que o cliente obtém ao comprar seu produto/serviço *
              </label>
              <textarea
                id="beneficios"
                name="beneficios"
                required
                rows={4}
                className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:shadow-[0_0_10px_rgba(147,51,234,0.3)] transition-all duration-300 resize-none"
                placeholder="Descreva os principais benefícios e diferenciais do seu produto/serviço"
              ></textarea>
            </div>

            <div className="mb-6">
              <label htmlFor="referencia" className="block text-white font-medium mb-2">
                Site de referência para nos inspirarmos
              </label>
              <input
                type="text"
                id="referencia"
                name="referencia"
                className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:shadow-[0_0_10px_rgba(147,51,234,0.3)] transition-all duration-300"
                placeholder="https://exemplo.com"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="dominio" className="block text-white font-medium mb-2">
                Você já tem domínio? Qual?
              </label>
              <input
                type="text"
                id="dominio"
                name="dominio"
                className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:shadow-[0_0_10px_rgba(147,51,234,0.3)] transition-all duration-300"
                placeholder="Ex: meusite.com.br"
              />
            </div>

            <div className="mb-8">
              <label htmlFor="textos" className="block text-white font-medium mb-2">
                Textos específicos que deseja no site
              </label>
              <textarea
                id="textos"
                name="textos"
                rows={6}
                className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:shadow-[0_0_10px_rgba(147,51,234,0.3)] transition-all duration-300 resize-none"
                placeholder="Cole aqui os textos que gostaria que fossem incluídos no site (títulos, descrições, copy, etc.)"
              ></textarea>
            </div>

            <div className="text-center">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center gap-3"
              >
                <Send className="w-5 h-5" />
                Enviar formulário
              </button>
            </div>
            
            <p className="text-center text-gray-400 text-sm mt-4">
              * Campos obrigatórios
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default FormularioPage;