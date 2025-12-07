
import React, { useState } from 'react';
import { BacteriaType, ClinicalCase, ClinicalCategory } from '../types';
import { generateClinicalCases } from '../services/geminiService';
import CaseCard from './CaseCard';

const AICaseGenerator: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ClinicalCategory>('UPPER');
  const [selectedBacteria, setSelectedBacteria] = useState<BacteriaType | ''>('');
  const [cases, setCases] = useState<ClinicalCase[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Mapping categories to bacteria options
  const bacteriaOptions: Record<ClinicalCategory, BacteriaType[]> = {
    UPPER: [
      BacteriaType.S_PYOGENES,
      BacteriaType.S_PNEUMONIAE,
      BacteriaType.H_INFLUENZAE,
      BacteriaType.M_CATARRHALIS
    ],
    LOWER: [
      BacteriaType.S_PNEUMONIAE,
      BacteriaType.H_INFLUENZAE,
      BacteriaType.S_AUREUS,
      BacteriaType.M_PNEUMONIAE,
      BacteriaType.C_PNEUMONIAE,
      BacteriaType.L_PNEUMOPHILA
    ],
    CNS: [
      BacteriaType.S_PNEUMONIAE,
      BacteriaType.N_MENINGITIDIS,
      BacteriaType.S_AGALACTIAE,
      BacteriaType.L_MONOCYTOGENES,
      BacteriaType.H_INFLUENZAE,
      BacteriaType.E_COLI
    ],
    ITU: [
      BacteriaType.E_COLI,
      BacteriaType.K_PNEUMONIAE,
      BacteriaType.P_MIRABILIS,
      BacteriaType.E_FAECALIS,
      BacteriaType.P_AERUGINOSA,
      BacteriaType.S_SAPROPHYTICUS,
      BacteriaType.S_AGALACTIAE
    ]
  };

  const handleGenerate = async () => {
    if (!selectedBacteria) return;

    setLoading(true);
    setError(null);
    setCases([]); // Clear previous results immediately

    try {
      const newCases = await generateClinicalCases(selectedBacteria, selectedCategory, 3);
      setCases(newCases);
    } catch (err) {
      setError("Erro ao gerar casos. Verifique a conexão e tente novamente.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getThemeColor = () => {
    if (selectedCategory === 'UPPER') return 'emerald';
    if (selectedCategory === 'LOWER') return 'blue';
    if (selectedCategory === 'CNS') return 'purple';
    return 'amber';
  };
  const theme = getThemeColor();

  return (
    <div className="flex-1 p-4 md:p-8 overflow-y-auto custom-scrollbar bg-slate-50 h-full">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 mb-8">
          <div className="text-center mb-8">
            <h2 className={`text-3xl font-bold mb-2 text-${theme}-900`}>Gerador de Casos Clínicos IA</h2>
            <p className="text-slate-600">Escolha o contexto e a bactéria para criar cenários de estudo personalizados.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* Context Selector */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wide">Contexto Clínico</label>
              <div className="grid grid-cols-2 gap-2">
                {(['UPPER', 'LOWER', 'CNS', 'ITU'] as ClinicalCategory[]).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                        setSelectedCategory(cat);
                        setSelectedBacteria(''); // Reset bacteria when category changes
                    }}
                    className={`py-3 px-4 rounded-lg text-sm font-semibold transition-all border-2
                      ${selectedCategory === cat 
                        ? `border-${theme}-500 bg-${theme}-50 text-${theme}-700 shadow-sm` 
                        : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-slate-300'}`}
                  >
                    {cat === 'UPPER' ? 'Vias Altas' : cat === 'LOWER' ? 'Vias Baixas' : cat === 'CNS' ? 'Sist. Nervoso' : 'Trato Urinário'}
                  </button>
                ))}
              </div>
            </div>

            {/* Bacteria Selector */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wide">Patógeno Alvo</label>
              <select
                value={selectedBacteria}
                onChange={(e) => setSelectedBacteria(e.target.value as BacteriaType)}
                className={`w-full p-3 rounded-lg border-2 border-slate-200 bg-slate-50 text-slate-700 font-medium focus:outline-none focus:border-${theme}-500 transition-colors`}
              >
                <option value="" disabled>Selecione uma bactéria...</option>
                {bacteriaOptions[selectedCategory].map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={!selectedBacteria || loading}
            className={`w-full py-4 rounded-xl font-bold text-white shadow-md transition-all transform active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3
              bg-${theme}-600 hover:bg-${theme}-700`}
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Criando Casos...</span>
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                </svg>
                <span>Gerar Casos com IA</span>
              </>
            )}
          </button>
        </div>

        {error && (
          <div className="bg-red-50 text-red-700 p-4 rounded-lg mb-6 border border-red-200">
            {error}
          </div>
        )}

        {cases.length > 0 && (
          <div className="space-y-8 animate-fade-in">
            <h3 className="text-xl font-bold text-slate-700 border-b pb-2 mb-4">Casos Gerados:</h3>
            {cases.map((clinicalCase, index) => (
              <CaseCard 
                key={clinicalCase.id || index} 
                clinicalCase={clinicalCase} 
                index={index} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AICaseGenerator;
