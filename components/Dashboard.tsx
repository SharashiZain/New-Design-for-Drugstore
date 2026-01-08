import React from 'react';
import { ViewState } from '../types';
import { ICONS } from '../constants';

interface DashboardProps {
  setView: (view: ViewState) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ setView }) => {
  const StatCard = ({ title, value, subtext, icon: Icon, colorClass, borderClass }: any) => (
    <div className={`bg-white p-6 rounded-lg border-l-4 shadow-sm ${borderClass} flex items-start justify-between group hover:shadow-md transition-all`}>
      <div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">{title}</p>
        <h3 className="text-3xl font-bold text-slate-800 tracking-tight">{value}</h3>
        <p className="text-xs text-slate-500 mt-2 font-medium">{subtext}</p>
      </div>
      <div className={`p-3 rounded-full ${colorClass} opacity-80 group-hover:opacity-100 transition-opacity`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
    </div>
  );

  const QuickAction = ({ view, title, icon: Icon, sub }: any) => (
    <button
      onClick={() => setView(view)}
      className="flex items-center p-4 bg-white border border-slate-200 rounded-lg shadow-sm hover:border-teal-400 hover:shadow-md transition-all group text-left"
    >
      <div className="w-12 h-12 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center mr-4 group-hover:bg-teal-50 group-hover:border-teal-100 transition-colors">
        <Icon className="w-6 h-6 text-slate-400 group-hover:text-teal-600 transition-colors" />
      </div>
      <div>
        <h3 className="font-bold text-slate-700 group-hover:text-teal-700">{title}</h3>
        <p className="text-xs text-slate-500">{sub}</p>
      </div>
    </button>
  );

  return (
    <div className="p-8 h-full overflow-y-auto bg-slate-50/50">
      <header className="mb-8 flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <ICONS.Activity className="w-6 h-6 text-teal-600" /> Pharmacy Overview
          </h2>
          <p className="text-slate-500 mt-1 text-sm">Shift Report • {new Date().toLocaleDateString()}</p>
        </div>
        <div className="flex gap-2">
            <button className="px-4 py-2 bg-white border border-slate-200 text-slate-600 text-sm font-medium rounded hover:bg-slate-50">Print Report</button>
            <button className="px-4 py-2 bg-teal-600 text-white text-sm font-medium rounded hover:bg-teal-700 shadow-sm">End Shift</button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard 
          title="Today's Scripts" 
          value="124" 
          subtext="12 pending verification" 
          icon={ICONS.FileText} 
          colorClass="bg-blue-500"
          borderClass="border-blue-500"
        />
        <StatCard 
          title="Dispensed Items" 
          value="450" 
          subtext="$1,240.50 Revenue" 
          icon={ICONS.Pill} 
          colorClass="bg-teal-500"
          borderClass="border-teal-500"
        />
        <StatCard 
          title="Stock Alerts" 
          value="3" 
          subtext="Critical levels (< 10 units)" 
          icon={ICONS.AlertCircle} 
          colorClass="bg-red-500"
          borderClass="border-red-500"
        />
         <StatCard 
          title="Consultations" 
          value="8" 
          subtext="Patient interactions" 
          icon={ICONS.User} 
          colorClass="bg-indigo-500"
          borderClass="border-indigo-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-6">
           <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                  <h3 className="font-bold text-slate-700 flex items-center gap-2">
                      <ICONS.ClipboardList className="w-4 h-4 text-slate-400"/> Recent Activity
                  </h3>
                  <button className="text-xs text-teal-600 font-medium hover:underline">View All</button>
              </div>
              <table className="w-full text-sm text-left">
                  <thead className="bg-white text-slate-500 font-semibold border-b border-slate-100">
                      <tr>
                          <th className="px-6 py-3">Time</th>
                          <th className="px-6 py-3">Action</th>
                          <th className="px-6 py-3">Details</th>
                          <th className="px-6 py-3">User</th>
                      </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                      <tr className="hover:bg-slate-50">
                          <td className="px-6 py-3 text-slate-500 font-mono text-xs">10:42 AM</td>
                          <td className="px-6 py-3 text-slate-700">Sale Completed</td>
                          <td className="px-6 py-3 text-slate-500">Order #8832 (3 items)</td>
                          <td className="px-6 py-3 text-slate-500">Dr. Doe</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                          <td className="px-6 py-3 text-slate-500 font-mono text-xs">10:38 AM</td>
                          <td className="px-6 py-3 text-slate-700"><span className="text-red-500">Stock Warning</span></td>
                          <td className="px-6 py-3 text-slate-500">Amoxil 500mg below threshold</td>
                          <td className="px-6 py-3 text-slate-500">System</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                          <td className="px-6 py-3 text-slate-500 font-mono text-xs">10:15 AM</td>
                          <td className="px-6 py-3 text-slate-700">Inventory Update</td>
                          <td className="px-6 py-3 text-slate-500">Added 50 units of Panadol</td>
                          <td className="px-6 py-3 text-slate-500">Sarah J.</td>
                      </tr>
                  </tbody>
              </table>
           </div>
        </div>

        {/* Side Panel Actions */}
        <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wide mb-2">Workspace</h3>
            <QuickAction 
                view={ViewState.POS} 
                title="Dispense / POS" 
                sub="New Prescription or OTC" 
                icon={ICONS.ShoppingCart} 
            />
            <QuickAction 
                view={ViewState.INVENTORY} 
                title="Inventory" 
                sub="Stock & Expiry Check" 
                icon={ICONS.Package} 
            />
            <QuickAction 
                view={ViewState.AI_CONSULT} 
                title="Clinical AI" 
                sub="Interaction Checker" 
                icon={ICONS.Stethoscope} 
            />
            
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mt-6">
                <div className="flex items-start gap-3">
                    <ICONS.AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                        <h4 className="text-blue-800 font-bold text-sm">Pharmacist Note</h4>
                        <p className="text-blue-700 text-xs mt-1 leading-relaxed">
                            Recall alert issued for Batch #X992 (Ventolin). Please check stock immediately before dispensing.
                        </p>
                        <button className="mt-2 text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded font-medium hover:bg-blue-200">Acknowledge</button>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};