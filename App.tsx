import React, { useState } from 'react';
import { ViewState } from './types';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { POS } from './components/POS';
import { Inventory } from './components/Inventory';
import { AIConsultant } from './components/AIConsultant';

const App: React.FC = () => {
  const [currentView, setView] = useState<ViewState>(ViewState.DASHBOARD);

  const renderView = () => {
    switch (currentView) {
      case ViewState.DASHBOARD:
        return <Dashboard setView={setView} />;
      case ViewState.POS:
        return <POS />;
      case ViewState.INVENTORY:
        return <Inventory />;
      case ViewState.AI_CONSULT:
          return <AIConsultant />;
      default:
        return <Dashboard setView={setView} />;
    }
  };

  return (
    <div className="flex h-screen w-screen bg-slate-50 overflow-hidden font-sans text-slate-900">
      <Sidebar currentView={currentView} setView={setView} />
      <main className="flex-1 h-full relative overflow-hidden">
        {renderView()}
      </main>
    </div>
  );
};

export default App;