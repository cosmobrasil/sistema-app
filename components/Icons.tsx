import React from 'react';
import { Network, BarChart3, ClipboardCheck, BrainCircuit } from 'lucide-react';

interface IconProps {
  name: string;
  className?: string;
}

export const DynamicIcon: React.FC<IconProps> = ({ name, className }) => {
  switch (name) {
    case 'Network':
      return <Network className={className} />;
    case 'BarChart':
      return <BarChart3 className={className} />;
    case 'ClipboardCheck':
      return <ClipboardCheck className={className} />;
    case 'Brain':
      return <BrainCircuit className={className} />;
    default:
      return <Network className={className} />;
  }
};