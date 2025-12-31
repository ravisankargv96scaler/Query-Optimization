import React, { useState } from 'react';
import { 
  Search, 
  Database, 
  Network, 
  Code2, 
  Zap, 
  GraduationCap, 
  Menu,
  X
} from 'lucide-react';
import { Tab } from './types';
import FullTableScan from './components/FullTableScan';
import IndexingBasics from './components/IndexingBasics';
import QueryPlanner from './components/QueryPlanner';
import Sargability from './components/Sargability';
import MaterializedViews from './components/MaterializedViews';
import Quiz from './components/Quiz';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.FULL_SCAN);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const tabs = [
    { id: Tab.FULL_SCAN, label: 'The Problem', icon: Search },
    { id: Tab.INDEXING, label: 'The Hero (Indexing)', icon: Database },
    { id: Tab.QUERY_PLANNER, label: 'Query Planner', icon: Network },
    { id: Tab.SARGABILITY, label: 'SARGability', icon: Code2 },
    { id: Tab.MATERIALIZED_VIEWS, label: 'Materialized Views', icon: Zap },
    { id: Tab.QUIZ, label: 'Quiz', icon: GraduationCap },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case Tab.FULL_SCAN: return <FullTableScan />;
      case Tab.INDEXING: return <IndexingBasics />;
      case Tab.QUERY_PLANNER: return <QueryPlanner />;
      case Tab.SARGABILITY: return <Sargability />;
      case Tab.MATERIALIZED_VIEWS: return <MaterializedViews />;
      case Tab.QUIZ: return <Quiz />;
      default: return <FullTableScan />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-blue-500 selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Database className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
                DB Optimizer Pro
              </h1>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex space-x-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-slate-400 hover:text-white p-2"
              >
                {mobileMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-800 bg-slate-900">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 w-full px-3 py-3 rounded-md text-base font-medium ${
                    activeTab === tab.id
                      ? 'bg-blue-600/20 text-blue-400'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden min-h-[600px]">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
