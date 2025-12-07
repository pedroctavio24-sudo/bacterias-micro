
export enum BacteriaType {
  // Shared / Multi-system
  S_PNEUMONIAE = 'Streptococcus pneumoniae',
  H_INFLUENZAE = 'Haemophilus influenzae',
  P_AERUGINOSA = 'Pseudomonas aeruginosa',
  E_COLI = 'Escherichia coli',
  
  // Predominantly Upper Respiratory
  S_PYOGENES = 'Streptococcus pyogenes',
  M_CATARRHALIS = 'Moraxella catarrhalis',

  // Predominantly Lower Respiratory
  S_AUREUS = 'Staphylococcus aureus',
  M_PNEUMONIAE = 'Mycoplasma pneumoniae',
  C_PNEUMONIAE = 'Chlamydophila pneumoniae',
  L_PNEUMOPHILA = 'Legionella pneumophila',

  // CNS Specific
  N_MENINGITIDIS = 'Neisseria meningitidis',
  L_MONOCYTOGENES = 'Listeria monocytogenes',
  S_AGALACTIAE = 'Streptococcus agalactiae',

  // ITU Specific
  K_PNEUMONIAE = 'Klebsiella pneumoniae',
  P_MIRABILIS = 'Proteus mirabilis',
  E_FAECALIS = 'Enterococcus faecalis/faecium',
  S_SAPROPHYTICUS = 'Staphylococcus saprophyticus'
}

export type ClinicalCategory = 'UPPER' | 'LOWER' | 'CNS' | 'ITU';

export type QuizCategory = ClinicalCategory | 'ANTIMICROBIALS';

export type ViewMode = 'THEORY' | 'AI_GENERATOR' | 'QUIZ';

export interface ClinicalCase {
  id: string;
  title: string;
  patientProfile: string; 
  symptoms: string;
  physicalExam: string;
  question: string;
  diagnosis: string;
  treatment: string;
  explanation: string;
}

export interface BacteriaInfo {
  name: BacteriaType;
  morphology: string;           // Morfología / Características
  type: string;                 // Estricto u Oportunista
  epidemiology: string;         // Dónde se adquieren / Poblaciones afectadas
  virulenceFactors: string;     // Factores de virulencia principales
  clinicalManifestations: string; // Manifestaciones clínicas
  complications: string;        // Complicaciones
  classification?: string;      // Supurativo / No supurativo
  diagnosis?: string;           // Diagnóstico (Specific for Lower/CNS)
  treatment: string;            // Tratamiento antibiótico recomendado
}

export type QuestionType = 'multiple-choice' | 'open-ended';

export interface QuizOption {
  id: string;
  text: string;
}

export interface QuizQuestion {
  id: string;
  text: string;
  type: QuestionType;
  context?: string; 
  options?: QuizOption[];
  correctAnswer: string; 
}

export interface QuizTopic {
  id: QuizCategory;
  title: string;
  description: string;
  questions: QuizQuestion[];
}
