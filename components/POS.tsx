import React, { useState, useMemo } from 'react';
import { Product, CartItem } from '../types';
import { MOCK_INVENTORY, ICONS } from '../constants';
import { checkDrugInteractions } from '../services/geminiService';

export const POS: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isProcessing, setIsProcessing] = useState(false);
  const [patientName, setPatientName] = useState('Walk-in Customer');
  const [isPrescriptionOrder, setIsPrescriptionOrder] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);

  const categories = ['All', 'Antibiotics', 'Pain Relief', 'Chronic Care', 'Allergy', 'Vitamins', 'First Aid'];

  const filteredProducts = useMemo(() => {
    return MOCK_INVENTORY.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            product.genericName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            product.sku.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setAiAnalysis(null);
    if(product.requiresPrescription) setIsPrescriptionOrder(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + tax;

  const handleRunInteractions = async () => {
    if (cart.length < 2) {
      setAiAnalysis("Add at least two items to check for interactions.");
      return;
    }
    setIsProcessing(true);
    const result = await checkDrugInteractions(cart);
    setAiAnalysis(result);
    setIsProcessing(false);
  };

  return (
    <div className="flex h-full bg-slate-100 font-sans">
      {/* Left Panel: Catalogue */}
      <div className="flex-1 flex flex-col border-r border-slate-300">
        {/* Search Header */}
        <div className="p-5 bg-white border-b border-slate-200">
          <div className="flex justify-between items-center mb-4">
             <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                 <ICONS.Package className="w-5 h-5 text-teal-600"/> Medication Catalogue
             </h2>
             <div className="text-xs text-slate-400">Press 'F1' to focus search</div>
          </div>
          <div className="relative">
            <input 
              type="text" 
              placeholder="Scan SKU or Search Name..." 
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-300 rounded text-slate-700 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              autoFocus
            />
            <ICONS.Pill className="absolute left-3 top-3.5 text-slate-400 w-5 h-5" />
          </div>
          
          <div className="flex space-x-2 mt-4 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 text-xs font-bold uppercase tracking-wide rounded transition-colors border ${
                  selectedCategory === cat 
                    ? 'bg-teal-700 text-white border-teal-700' 
                    : 'bg-white text-slate-500 border-slate-200 hover:border-teal-300 hover:text-teal-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-100">
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredProducts.map(product => (
              <div 
                key={product.id}
                onClick={() => addToCart(product)}
                className="relative bg-white border border-slate-200 rounded-lg shadow-sm hover:shadow-lg hover:border-teal-400 transition-all cursor-pointer group flex flex-col overflow-hidden h-[180px]"
              >
                {/* Medicine Box Visual Strip */}
                <div className={`h-2 w-full ${product.requiresPrescription ? 'bg-red-500' : 'bg-green-500'}`} />
                
                <div className="p-4 flex flex-col h-full justify-between">
                    <div>
                        <div className="flex justify-between items-start">
                            {product.requiresPrescription && (
                                <span className="text-[10px] font-bold text-red-600 border border-red-200 bg-red-50 px-1.5 py-0.5 rounded">Rx</span>
                            )}
                            <span className="text-[10px] text-slate-400 ml-auto">{product.stock} units</span>
                        </div>
                        <h4 className="font-bold text-slate-800 leading-tight mt-1 text-sm group-hover:text-teal-700">{product.name}</h4>
                        <p className="text-[11px] text-slate-500 font-medium truncate">{product.genericName}</p>
                        <p className="text-[10px] text-slate-400 mt-1">{product.dosage}</p>
                    </div>

                    <div className="flex justify-between items-end mt-2">
                        <span className="font-bold text-base text-slate-800">${product.price.toFixed(2)}</span>
                        <div className="w-6 h-6 rounded bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                            +
                        </div>
                    </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel: Prescription/Cart */}
      <div className="w-[420px] bg-white flex flex-col shadow-2xl z-10 border-l border-slate-300">
        
        {/* Patient Info Header */}
        <div className="bg-slate-50 p-4 border-b border-slate-200">
            <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-400 uppercase">Patient</span>
                <button className="text-xs text-teal-600 hover:underline">Change</button>
            </div>
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-teal-100 flex items-center justify-center">
                    <ICONS.User className="w-5 h-5 text-teal-700" />
                </div>
                <div>
                    <h3 className="font-bold text-slate-800">{patientName}</h3>
                    <p className="text-xs text-slate-500">ID: #WALK-IN-001</p>
                </div>
            </div>
        </div>

        {/* Dispensing Tray Header */}
        <div className="px-5 py-3 bg-white border-b border-slate-100 flex justify-between items-center shadow-sm z-10">
          <h2 className="font-bold text-slate-700 flex items-center gap-2 text-sm uppercase tracking-wide">
            <ICONS.ClipboardList className="w-4 h-4 text-teal-600" /> Dispensing Tray
          </h2>
          <button 
            onClick={() => { setCart([]); setIsPrescriptionOrder(false); setAiAnalysis(null); }}
            className="text-xs text-red-500 hover:text-red-700 font-medium hover:bg-red-50 px-2 py-1 rounded transition-colors"
          >
            Clear All
          </button>
        </div>

        {/* Cart List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2 bg-slate-50/50">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-300">
              <ICONS.ShoppingCart className="w-12 h-12 mb-2 opacity-50" />
              <p className="text-sm">Scan medication to dispense</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex flex-col p-3 bg-white border border-slate-200 rounded shadow-sm hover:border-teal-300 transition-colors">
                 <div className="flex justify-between items-start">
                    <div>
                         <div className="flex items-center gap-2">
                             {item.requiresPrescription && <ICONS.FileText className="w-3 h-3 text-red-500" title="Rx Required"/>}
                             <h5 className="font-bold text-slate-700 text-sm">{item.name}</h5>
                         </div>
                         <p className="text-xs text-slate-500">{item.genericName} • {item.dosage}</p>
                    </div>
                    <p className="font-mono font-medium text-slate-800 text-sm">${(item.price * item.quantity).toFixed(2)}</p>
                 </div>
                 
                 <div className="flex justify-between items-center mt-3 pt-2 border-t border-slate-50">
                    <span className="text-[10px] text-slate-400 font-mono">{item.sku}</span>
                    <div className="flex items-center bg-slate-100 rounded">
                        <button onClick={() => updateQuantity(item.id, -1)} className="px-2 py-0.5 text-slate-500 hover:text-black hover:bg-slate-200 rounded-l">-</button>
                        <span className="text-xs font-bold w-6 text-center text-slate-700">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="px-2 py-0.5 text-slate-500 hover:text-black hover:bg-slate-200 rounded-r">+</button>
                    </div>
                 </div>
              </div>
            ))
          )}
        </div>

        {/* Clinical Safety Check Area */}
        {cart.length > 0 && (
          <div className="px-4 py-3 bg-white border-t border-slate-200">
            <button 
              onClick={handleRunInteractions}
              disabled={isProcessing}
              className={`w-full py-2.5 rounded text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                  aiAnalysis 
                  ? 'bg-white border border-indigo-200 text-indigo-700' 
                  : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
              }`}
            >
              <ICONS.Stethoscope className="w-4 h-4" />
              {isProcessing ? 'Analyzing Interactions...' : 'Run Clinical Safety Check'}
            </button>
            {aiAnalysis && (
              <div className="mt-3 p-3 bg-indigo-50 rounded text-xs text-indigo-900 border border-indigo-100 max-h-40 overflow-y-auto shadow-inner leading-relaxed">
                <strong className="block mb-1 text-indigo-700">Clinical Analysis:</strong>
                <span className="whitespace-pre-wrap">{aiAnalysis}</span>
              </div>
            )}
          </div>
        )}

        {/* Payment Footer */}
        <div className="p-5 bg-slate-800 text-white shadow-[0_-5px_15px_rgba(0,0,0,0.1)]">
          <div className="space-y-1 mb-4 text-sm">
            <div className="flex justify-between text-slate-400">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xl font-bold pt-3 border-t border-slate-600 mt-2 text-teal-400">
              <span>Total Due</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          <button className="w-full py-3 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2 uppercase tracking-wide text-sm">
             <ICONS.CheckCircle className="w-5 h-5" />
             {isPrescriptionOrder ? 'Verify & Dispense' : 'Process Payment'}
          </button>
        </div>
      </div>
    </div>
  );
};