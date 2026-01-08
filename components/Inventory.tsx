import React, { useState, useEffect } from 'react';
import { MOCK_INVENTORY, ICONS } from '../constants';
import { getInventoryInsights } from '../services/geminiService';

export const Inventory: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const getStatus = (stock: number) => {
    if (stock <= 20) return { label: 'LOW STOCK', class: 'bg-red-50 text-red-700 border-red-200' };
    if (stock <= 50) return { label: 'MODERATE', class: 'bg-orange-50 text-orange-700 border-orange-200' };
    return { label: 'OPTIMAL', class: 'bg-green-50 text-green-700 border-green-200' };
  };

  const handleGetInsights = async () => {
    setLoading(true);
    const data = await getInventoryInsights(MOCK_INVENTORY);
    setInsight(data);
    setLoading(false);
  }

  return (
    <div className="p-8 h-full overflow-y-auto bg-slate-50/50">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <ICONS.Package className="w-6 h-6 text-teal-600"/> Inventory Control
          </h2>
          <p className="text-sm text-slate-500">Master Stock List • 2 Locations</p>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={handleGetInsights}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-50 border border-indigo-200 text-indigo-700 rounded hover:bg-indigo-100 transition-colors text-sm font-medium"
          >
            <ICONS.Bot className="w-4 h-4" />
            {loading ? "Analyzing Stock..." : "AI Forecast"}
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded hover:bg-teal-700 shadow-sm transition-colors text-sm font-medium">
            <ICONS.Package className="w-4 h-4" />
            Receive Stock
          </button>
        </div>
      </div>

      {insight && (
          <div className="mb-6 p-5 bg-white border-l-4 border-indigo-500 rounded shadow-sm">
             <h3 className="text-indigo-900 font-bold flex items-center gap-2 mb-2 text-sm uppercase tracking-wide">
                 <ICONS.Bot className="w-4 h-4"/> AI Stock Analysis
             </h3>
             <p className="whitespace-pre-wrap text-sm text-slate-600 leading-relaxed font-mono bg-slate-50 p-3 rounded border border-slate-100">{insight}</p>
          </div>
      )}

      <div className="bg-white rounded border border-slate-200 shadow-sm overflow-hidden">
        {/* Table Toolbar */}
        <div className="p-3 bg-slate-50 border-b border-slate-200 flex gap-4">
          <div className="relative">
             <input 
                type="text" 
                placeholder="Search..." 
                className="pl-8 pr-4 py-1.5 bg-white border border-slate-300 rounded text-sm w-64 focus:outline-none focus:border-teal-500"
              />
             <ICONS.Package className="w-3 h-3 absolute left-3 top-2.5 text-slate-400"/>
          </div>
          
          <select className="px-3 py-1.5 bg-white border border-slate-300 rounded text-sm focus:outline-none focus:border-teal-500 text-slate-600">
             <option>All Categories</option>
             <option>Antibiotics</option>
             <option>Pain Relief</option>
          </select>
        </div>
        
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-100 text-slate-500 text-[11px] uppercase font-bold tracking-wider">
            <tr>
              <th className="px-6 py-3 border-b border-slate-200">Drug Name / Generic</th>
              <th className="px-6 py-3 border-b border-slate-200">Classification</th>
              <th className="px-6 py-3 border-b border-slate-200">SKU / Batch</th>
              <th className="px-6 py-3 border-b border-slate-200 text-right">Unit Price</th>
              <th className="px-6 py-3 border-b border-slate-200 text-center">Stock</th>
              <th className="px-6 py-3 border-b border-slate-200">Expiration</th>
              <th className="px-6 py-3 border-b border-slate-200">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {MOCK_INVENTORY.map((item) => {
              const status = getStatus(item.stock);
              return (
                <tr key={item.id} className="hover:bg-blue-50/50 transition-colors group">
                  <td className="px-6 py-3 border-r border-transparent group-hover:border-slate-100">
                    <div>
                      <div className="font-bold text-slate-700 text-sm">{item.name}</div>
                      <div className="text-xs text-slate-400 italic">{item.genericName} ({item.dosage})</div>
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <span className="inline-block px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-[10px] font-bold uppercase tracking-wide border border-slate-200">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-xs text-slate-500 font-mono">
                      {item.sku}
                      <div className="text-[10px] text-slate-300">B: 2024-X99</div>
                  </td>
                  <td className="px-6 py-3 text-sm font-medium text-slate-700 text-right">${item.price.toFixed(2)}</td>
                  <td className="px-6 py-3 text-sm text-slate-700 font-bold text-center">{item.stock}</td>
                  <td className="px-6 py-3 text-xs text-slate-600">
                     <div className="flex items-center gap-1">
                        <ICONS.Activity className="w-3 h-3 text-slate-400" />
                        {item.expiryDate}
                     </div>
                  </td>
                  <td className="px-6 py-3">
                    <span className={`inline-flex px-2 py-0.5 rounded text-[10px] font-bold border ${status.class}`}>
                      {status.label}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};