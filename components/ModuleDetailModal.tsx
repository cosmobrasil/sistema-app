import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Activity, ArrowRight, Layers, Lightbulb } from 'lucide-react';
import { ModuleData } from '../types';
import { DynamicIcon } from './Icons';

interface ModuleDetailModalProps {
  module: ModuleData | null;
  onClose: () => void;
}

export const ModuleDetailModal: React.FC<ModuleDetailModalProps> = ({ module, onClose }) => {
  if (!module) return null;

  return (
    <AnimatePresence>
      {module && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              layoutId={`card-${module.id}`}
              onClick={(e) => e.stopPropagation()}
              className="bg-cosmo-surface w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 shadow-2xl relative scrollbar-hide"
            >
              {/* Header Image / Gradient Area */}
              <div className={`h-48 w-full bg-gradient-to-br ${module.color} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/30" />
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 p-2 bg-black/40 hover:bg-black/60 rounded-full text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
                <div className="absolute bottom-6 left-6 md:left-10 flex items-end gap-4">
                  <div className="p-4 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 shadow-lg">
                    <DynamicIcon name={module.iconName} className="w-10 h-10 text-white" />
                  </div>
                  <div>
                    <span className="text-xs font-bold tracking-wider uppercase text-white/80">Módulo {module.id}</span>
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-white mt-1">{module.title}</h2>
                  </div>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6 md:p-10 space-y-12">

                {/* Definition & Context */}
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="flex items-center gap-2 text-lg font-semibold text-cosmo-primary mb-3">
                      <Layers className="w-5 h-5" /> Definição
                    </h4>
                    <p className="text-gray-300 leading-relaxed">{module.definition}</p>
                  </div>
                  <div>
                    <h4 className="flex items-center gap-2 text-lg font-semibold text-cosmo-secondary mb-3">
                      <Activity className="w-5 h-5" /> Contexto
                    </h4>
                    <p className="text-gray-300 leading-relaxed">{module.context}</p>
                  </div>
                </div>

                {/* The "Deep Dive" Grid */}
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white/5 p-6 rounded-xl border border-white/5">
                    <h5 className="text-sm uppercase tracking-wide text-gray-400 font-bold mb-3">Impacto (Sistêmico)</h5>
                    <p className="text-sm text-gray-300">{module.impact}</p>
                  </div>
                  <div className="bg-white/5 p-6 rounded-xl border border-white/5">
                    <h5 className="text-sm uppercase tracking-wide text-gray-400 font-bold mb-3">Outcome (Resultados)</h5>
                    <p className="text-sm text-gray-300">{module.outcome}</p>
                  </div>
                  <div className="bg-white/5 p-6 rounded-xl border border-white/5">
                    <h5 className="text-sm uppercase tracking-wide text-gray-400 font-bold mb-3">Inovação & P&D</h5>
                    <p className="text-sm text-gray-300">{module.innovation}</p>
                  </div>
                </div>

                {/* Development Stages */}
                <div>
                  <h4 className="flex items-center gap-2 text-xl font-display font-bold text-white mb-6">
                    <ArrowRight className="w-6 h-6 text-cosmo-accent" /> Trilha Evolutiva
                  </h4>
                  <div className="relative border-l-2 border-white/10 ml-3 space-y-8 pl-8 py-2">
                    {module.stages.map((stage, idx) => (
                      <div key={idx} className="relative">
                        <span className={`absolute -left-[41px] top-1 w-6 h-6 rounded-full border-4 border-cosmo-surface ${idx === 0 ? 'bg-cosmo-accent' : 'bg-gray-600'}`}></span>
                        <p className="text-gray-200">{stage}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer / Link */}
                <div className="border-t border-white/10 pt-8 flex justify-between items-center flex-wrap gap-4">
                  <div className="text-sm text-gray-500">
                    Input Necessário: <span className="text-gray-400">{module.input}</span>
                  </div>

                  {module.currentSystemUrl && module.currentSystemUrl !== '#' && (
                    <a
                      href={module.currentSystemUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-white text-cosmo-dark font-bold rounded-full hover:bg-gray-200 transition-colors"
                    >
                      Acessar {module.currentSystemName}
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  {module.currentSystemUrl === '#' && (
                    <span className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 text-gray-400 font-bold rounded-full cursor-not-allowed">
                      Em desenvolvimento
                    </span>
                  )}
                </div>

              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};