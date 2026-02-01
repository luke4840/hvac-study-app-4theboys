import React, { useState } from 'react';
import { MemoryGame } from './components/MemoryGame';
import { PhaseChangeChart } from './components/PhaseChangeChart';
import { ThermometerSnowflake, BookOpen, BarChart3, Wrench } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'game' | 'chart'>('game');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500 selection:text-white">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-md">
                <Wrench className="text-white h-6 w-6" />
            </div>
            <div>
                <h1 className="text-xl font-bold text-white tracking-tight">HVAC Master</h1>
                <p className="text-xs text-slate-400 font-medium">Study Tool & Reference</p>
            </div>
          </div>
          
          <nav className="flex gap-2">
            <button
              onClick={() => setActiveTab('game')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all text-sm font-medium ${
                activeTab === 'game'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <BookOpen size={18} />
              Flash Cards
            </button>
            <button
              onClick={() => setActiveTab('chart')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all text-sm font-medium ${
                activeTab === 'chart'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <BarChart3 size={18} />
              Phase Change Chart
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-8 animate-in fade-in duration-500">
        {activeTab === 'game' ? <MemoryGame /> : <PhaseChangeChart />}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 mt-12 bg-slate-900">
        <div className="max-w-6xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p className="mb-2">HVAC Master Study Tool</p>
          <div className="flex justify-center items-center gap-2 text-xs">
            <ThermometerSnowflake size={14} />
            <span>Built with React, Tailwind & Gemini API</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
