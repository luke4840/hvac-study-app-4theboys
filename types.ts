export interface StudyItem {
  id: string;
  category: 'Latent Heat' | 'Conversion' | 'Specific Heat' | 'Formulas';
  concept: string;
  value: string;
  mnemonic: string;
  description: string;
  distractors?: string[];
}

export interface PhaseChangeDataPoint {
  heatAdded: number;
  temperature: number;
  phase: string;
  description: string;
}