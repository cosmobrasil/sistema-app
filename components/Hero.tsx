import React from 'react';
import { motion } from 'framer-motion';
import { Recycle } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-cosmo-dark">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cosmo-primary/20 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cosmo-secondary/20 rounded-full blur-[128px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            <span className="text-sm font-medium text-gray-300 tracking-wide uppercase">Sistema de Inovação Cosmobrasil</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight">
            Ecossistema de <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cosmo-primary via-white to-cosmo-secondary">
              Circularidade
            </span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-400 mb-10 leading-relaxed">
            Uma estrutura tecnológica integrada para conectar dados, inteligência e governança. 
            Transformando setores produtivos e territórios através da inovação circular.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#modules" 
              onClick={(e) => scrollToSection(e, 'modules')}
              className="px-8 py-4 bg-white text-cosmo-dark font-bold rounded-lg hover:bg-gray-200 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              Explorar Módulos
            </a>
            <a 
              href="#about" 
              onClick={(e) => scrollToSection(e, 'about')}
              className="px-8 py-4 bg-transparent border border-white/20 text-white font-bold rounded-lg hover:bg-white/5 transition-all cursor-pointer"
            >
              Saiba Mais
            </a>
          </div>
        </motion.div>

        {/* Animated Visual */}
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mt-20 relative"
        >
            <div className="w-64 h-64 md:w-96 md:h-96 border border-white/10 rounded-full flex items-center justify-center relative animate-[spin_20s_linear_infinite]">
                <div className="absolute inset-0 rounded-full border-t border-cosmo-primary/50"></div>
                <div className="absolute inset-2 rounded-full border-b border-cosmo-secondary/50 rotate-90"></div>
                <div className="absolute inset-4 rounded-full border-r border-cosmo-accent/50 rotate-180"></div>
                
                <Recycle className="w-24 h-24 text-white/20 animate-none" />
            </div>
        </motion.div>
      </div>
    </section>
  );
};