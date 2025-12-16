import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ModuleCard } from './components/ModuleCard';
import { ModuleDetailModal } from './components/ModuleDetailModal';
import { CosmoChat } from './components/CosmoChat';
import { MODULES, SYSTEM_DESCRIPTION } from './constants';
import { ModuleData } from './types';

function App() {
  const [selectedModule, setSelectedModule] = useState<ModuleData | null>(null);

  return (
    <div className="bg-cosmo-dark min-h-screen text-slate-100 font-sans selection:bg-cosmo-primary selection:text-white">
      <Header />
      
      <main>
        <Hero />
        
        {/* Intro Text Section */}
        <section id="about" className="py-20 bg-cosmo-surface/30 scroll-mt-16">
            <div className="max-w-4xl mx-auto px-6 text-center">
                <h2 className="text-3xl font-display font-bold text-white mb-8">A Visão Sistêmica</h2>
                <p className="text-lg text-gray-300 leading-relaxed">
                    {SYSTEM_DESCRIPTION}
                </p>
            </div>
        </section>

        {/* Modules Grid */}
        <section id="modules" className="py-24 relative scroll-mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16">
              <h2 className="text-4xl font-display font-bold text-white mb-4">4 Tecnologias Integradas</h2>
              <p className="text-gray-400 max-w-2xl">
                O sistema opera através de quatro módulos interdependentes, criando um ciclo contínuo de dados, inteligência e ação.
                <br/><span className="text-sm text-cosmo-primary mt-2 block">Clique nos cartões para aprofundar.</span>
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {MODULES.map((module) => (
                <ModuleCard 
                  key={module.id} 
                  module={module} 
                  onClick={setSelectedModule} 
                />
              ))}
            </div>
          </div>
        </section>

        {/* Future Vision / Footer-ish section */}
        <section id="future" className="py-24 border-t border-white/5 bg-gradient-to-b from-cosmo-dark to-black scroll-mt-16">
             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl font-display font-bold text-white mb-8">Rumo a um Futuro Circular</h2>
                <p className="text-gray-400 max-w-3xl mx-auto mb-12">
                    A integração entre módulos, a construção de métricas inéditas e a transposição de metodologias 
                    internacionais para a realidade brasileira reforçam o caráter inovador do Cosmobrasil.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    <div>
                        <div className="text-4xl font-bold text-cosmo-primary mb-2">100%</div>
                        <div className="text-sm text-gray-500 uppercase tracking-wider">Digital</div>
                    </div>
                    <div>
                        <div className="text-4xl font-bold text-cosmo-secondary mb-2">IA</div>
                        <div className="text-sm text-gray-500 uppercase tracking-wider">Cognitiva</div>
                    </div>
                    <div>
                        <div className="text-4xl font-bold text-cosmo-accent mb-2">4.0</div>
                        <div className="text-sm text-gray-500 uppercase tracking-wider">Indústria</div>
                    </div>
                     <div>
                        <div className="text-4xl font-bold text-purple-500 mb-2">ESG</div>
                        <div className="text-sm text-gray-500 uppercase tracking-wider">Compliance</div>
                    </div>
                </div>
                <div className="mt-20 text-gray-600 text-sm">
                    &copy; {new Date().getFullYear()} Cosmobrasil Innovation System. Todos os direitos reservados.
                </div>
             </div>
        </section>
      </main>

      {/* Interactive Elements */}
      <ModuleDetailModal 
        module={selectedModule} 
        onClose={() => setSelectedModule(null)} 
      />
      
      <CosmoChat />
    </div>
  );
}

export default App;