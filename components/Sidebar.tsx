import React from 'react';
import { ViewState } from '../types';
import { ICONS } from '../constants';

interface SidebarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const NavItem = ({ view, icon: Icon, label }: { view: ViewState; icon: any; label: string }) => (
    <button
      onClick={() => setView(view)}
      className={`w-full flex items-center space-x-3 px-6 py-4 transition-all duration-200 border-l-4 ${
        currentView === view
          ? 'bg-teal-50 border-teal-600 text-teal-800'
          : 'text-slate-500 border-transparent hover:bg-slate-50 hover:text-teal-600'
      }`}
    >
      <Icon className={`w-5 h-5 ${currentView === view ? 'text-teal-600' : 'text-slate-400'}`} />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="w-64 h-screen bg-white flex flex-col shadow-xl z-20 border-r border-slate-200">
      {/* Brand Header */}
      <div className="p-6 border-b border-slate-100 bg-teal-700">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
             <ICONS.Cross className="w-6 h-6 text-teal-700" />
          </div>
          <div className="text-white">
            <h1 className="text-lg font-bold tracking-tight leading-none">PharmaCore</h1>
            <p className="text-[10px] uppercase tracking-wider opacity-80 mt-1">Dispensing System</p>
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="bg-teal-50 border border-teal-100 rounded-lg p-3">
            <p className="text-xs text-teal-600 uppercase font-bold mb-1">Store Status</p>
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-sm font-semibold text-teal-900">Open for Dispensing</span>
            </div>
        </div>
      </div>

      <nav className="flex-1 mt-2">
        <p className="px-6 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">Main Modules</p>
        <NavItem view={ViewState.DASHBOARD} icon={ICONS.LayoutDashboard} label="Dashboard" />
        <NavItem view={ViewState.POS} icon={ICONS.Pill} label="Dispensing (POS)" />
        <NavItem view={ViewState.INVENTORY} icon={ICONS.ClipboardList} label="Inventory" />
        <NavItem view={ViewState.AI_CONSULT} icon={ICONS.Stethoscope} label="Clinical Consult" />
      </nav>

      <div className="p-4 border-t border-slate-200 bg-slate-50">
        <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-white transition-colors cursor-pointer border border-transparent hover:border-slate-200">
          <div className="w-9 h-9 rounded-full bg-teal-100 border border-teal-200 flex items-center justify-center text-teal-700 font-bold">
            JD
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-bold text-slate-700 truncate">Dr. John Doe</p>
            <p className="text-xs text-slate-500 flex items-center gap-1">
               <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> On Duty
            </p>
          </div>
          <ICONS.LogOut className="w-4 h-4 text-slate-400 hover:text-red-500" />
        </div>
      </div>
    </div>
  );
};