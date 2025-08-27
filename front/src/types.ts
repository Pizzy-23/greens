export enum SpectrumType {
  FULL_SPECTRUM = 'Full Spectrum',
  BROAD_SPECTRUM = 'Broad Spectrum',
}

export enum AnvisaStatus {
  APPROVED = 'approved',
  IN_ANALYSIS = 'in analysis',
  NOT_APPROVED = 'not approved',
}

export const THERAPEUTIC_CATEGORIES = [ 
  'Pain Management',
  'Epilepsy',
  'Multiple Sclerosis',
  'Cancer Treatment',
  'Anxiety',
  'Insomnia',
  'Neurology', 
  'Pediatrics', 
  'Other',
];

export interface Product {
  id: string;
  name: string;
  spectrumType: SpectrumType;
  thcPercentual: number;
  cbdPercentual: number;
  therapeuticCategory: string;
  anvisaStatus: AnvisaStatus;
  riskExplanation?: string;
}

export interface CreateProductInput {
  name: string;
  spectrumType: SpectrumType;
  thcPercentual: number;
  cbdPercentual: number;
  therapeuticCategory: string;
  anvisaStatus: AnvisaStatus;
}
