import React from 'react';
import { motion } from 'framer-motion';
import { ModuleData } from '../types';
import { DynamicIcon } from './Icons';
import { ArrowRight } from 'lucide-react';

interface ModuleCardProps {
  module: ModuleData;
  onClick: (module: ModuleData) => void;
}

export const ModuleCard: React.FC<ModuleCardProps> = ({ module, onClick }) => {
  return (
    <motion.div
      layoutId={`card-${module.id}`}
      onClick={() => onClick(module)}
      whileHover={{ y: -5, scale: 1.02 }}
      className="group relative cursor-pointer"
    >
      <div className="absolute -inset-0.5 bg-gradient-to-r opacity-50 group-hover:opacity-100 transition duration-500 blur rounded-2xl"
           style={{ backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))`, }}
      ></div>
      
      {/* Dynamic gradient border simulation via background */}
      <div className={`relative h-full bg-cosmo-surface border border-white/5 rounded-2xl p-6 overflow-hidden flex flex-col`}>
        {/* Accent Top Line */}
        <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${module.color}`} />
        
        <div className="mb-4">
            <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${module.color} bg-opacity-20`}>
                <DynamicIcon name={module.iconName} className="w-8 h-8 text-white" />
            </div>
        </div>

        <h3 className="text-xl font-display font-bold text-white mb-2">{module.title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
          {module.shortDescription}
        </p>

        <div className="flex items-center text-sm font-semibold text-white group-hover:gap-2 transition-all">
          <span>Explorar Módulo</span>
          <ArrowRight className="w-4 h-4 ml-1" />
        </div>
      </div>
    </motion.div>
  );
};