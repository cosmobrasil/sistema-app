export interface ModuleSection {
  title: string;
  content: string;
}

export interface ModuleData {
  id: number;
  title: string;
  shortDescription: string;
  iconName: 'Network' | 'BarChart' | 'ClipboardCheck' | 'Brain';
  color: string;
  currentSystemUrl?: string;
  currentSystemName?: string;
  
  // Deep dive content
  definition: string;
  context: string;
  impact: string; // Long term effects
  input: string; // Resources needed
  outcome: string; // Observable results
  output: string; // Direct deliverables
  innovation: string; // R&D characteristics
  stages: string[]; // Future vision stages
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}