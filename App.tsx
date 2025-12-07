
import React, { useState } from 'react';
import BacteriaSelector from './components/BacteriaSelector';
import InfoPanel from './components/InfoPanel';
import QuizModule from './components/QuizModule';
import AICaseGenerator from './components/AICaseGenerator';
import { BacteriaType, ClinicalCategory, ViewMode } from './types';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('THEORY');
  
  // Theory State
  const [selectedCategory, setSelectedCategory] = useState<ClinicalCategory>('UPPER');
  const [selectedBacteria, setSelectedBacteria] = useState<BacteriaType | null>(null);

  const handleCategorySelect = (category: ClinicalCategory) => {
    if (category !== selectedCategory) {
      setSelectedCategory(category);
      setSelectedBacteria(null);
    }
  };

  const handleBacteriaSelect = (bacteria: BacteriaType) => {
    setSelectedBacteria(bacteria);
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50 font-sans overflow-hidden">
      {/* Top Navigation Bar */}
      <header className="bg-slate-900 text-white p-3 shadow-md z-20 flex justify-between items-center px-6">
        <div className="flex items-center gap-2">
           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-emerald-400">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
           <h1 className="font-bold text-lg tracking-tight hidden md:block">MedCases</h1>
        </div>
        <div className="flex bg-slate-800 rounded-lg p-1 gap-1">
          <button 
            onClick={() => setViewMode('THEORY')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${viewMode === 'THEORY' ? 'bg-slate-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
          >
            Conteúdo Teórico
          </button>
          <button 
            onClick={() => setViewMode('AI_GENERATOR')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${viewMode === 'AI_GENERATOR' ? 'bg-slate-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
          >
            Casos Clínicos IA
          </button>
          <button 
            onClick={() => setViewMode('QUIZ')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${viewMode === 'QUIZ' ? 'bg-slate-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
          >
            Questionários
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      {viewMode === 'QUIZ' && (
        <div className="flex-1 overflow-hidden">
          <QuizModule />
        </div>
      )}

      {viewMode === 'AI_GENERATOR' && (
        <div className="flex-1 overflow-hidden">
          <AICaseGenerator />
        </div>
      )}

      {viewMode === 'THEORY' && (
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden transition-colors duration-500">
          <BacteriaSelector 
            selectedCategory={selectedCategory}
            onSelectCategory={handleCategorySelect}
            selectedBacteria={selectedBacteria} 
            onSelectBacteria={handleBacteriaSelect} 
          />

          <main className="flex-1 p-4 md:p-8 overflow-y-auto custom-scrollbar">
            <div className="max-w-4xl mx-auto">
              {!selectedBacteria ? (
                <div className="flex flex-col items-center justify-center h-[70vh] text-center space-y-6 animate-fade-in text-slate-400">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-24 h-24 opacity-20">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                  </svg>
                  <p className="text-lg font-medium">Selecione um tópico no menu lateral para estudar.</p>
                </div>
              ) : (
                <div className="animate-fade-in">
                  <InfoPanel bacteria={selectedBacteria} />
                </div>
              )}
            </div>
          </main>
        </div>
      )}
    </div>
  );
};

export default App;
