import React, { useState } from 'react';
import { ICONS } from '../constants';
import { GoogleGenAI } from "@google/genai";

export const AIConsultant: React.FC = () => {
    const [query, setQuery] = useState('');
    const [response, setResponse] = useState('');
    const [loading, setLoading] = useState(false);

    const handleConsult = async () => {
        if(!query.trim()) return;
        setLoading(true);
        const apiKey = process.env.API_KEY || '';
        if (!apiKey) {
            setResponse("API Key is missing.");
            setLoading(false);
            return;
        }

        const ai = new GoogleGenAI({ apiKey });
        try {
            const result = await ai.models.generateContent({
                model: 'gemini-3-flash-preview',
                contents: `You are a Senior Clinical Pharmacist. Provide a detailed, professional, and structured response to: ${query}. Use medical terminology where appropriate but explain clearly.`,
            });
            setResponse(result.text || "No response.");
        } catch (e) {
            setResponse("Error connecting to AI service.");
        }
        setLoading(false);
    }

    return (
        <div className="p-8 h-full bg-slate-50 flex flex-col items-center">
            <div className="max-w-4xl w-full">
                <div className="flex items-center gap-4 mb-8 pb-6 border-b border-slate-200">
                    <div className="w-14 h-14 bg-indigo-600 rounded flex items-center justify-center shadow-lg shadow-indigo-200">
                        <ICONS.Stethoscope className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">Clinical Decision Support</h2>
                        <p className="text-slate-500 text-sm">AI-Powered Pharmacological Reference & Consultation</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-1 space-y-4">
                        <div className="bg-white p-4 rounded border border-slate-200 shadow-sm">
                            <h4 className="font-bold text-slate-700 mb-2 text-sm">Suggested Queries</h4>
                            <ul className="text-sm text-slate-600 space-y-2">
                                <li className="cursor-pointer hover:text-indigo-600 flex items-center gap-2" onClick={() => setQuery("Contraindications for Amoxicillin with Warfarin")}>
                                    <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full"></span> Amoxil + Warfarin interactions
                                </li>
                                <li className="cursor-pointer hover:text-indigo-600 flex items-center gap-2" onClick={() => setQuery("Pediatric dosage for Paracetamol")}>
                                    <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full"></span> Ped. Paracetamol Dosage
                                </li>
                                <li className="cursor-pointer hover:text-indigo-600 flex items-center gap-2" onClick={() => setQuery("Side effects of Lisinopril")}>
                                    <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full"></span> Lisinopril Side Effects
                                </li>
                            </ul>
                        </div>
                         <div className="bg-indigo-50 p-4 rounded border border-indigo-100">
                            <h4 className="font-bold text-indigo-900 mb-1 text-xs uppercase">Disclaimer</h4>
                            <p className="text-xs text-indigo-800 leading-relaxed">
                                This tool aids clinical decision making but does not replace professional judgment. Verify all outputs with standard pharmacopoeia.
                            </p>
                        </div>
                    </div>

                    <div className="lg:col-span-2">
                         <div className="bg-white rounded shadow-sm border border-slate-200 p-1">
                            <textarea
                                className="w-full p-4 bg-white rounded text-slate-700 outline-none resize-none h-32 text-sm"
                                placeholder="Enter clinical query regarding drug interactions, dosage, or contraindications..."
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                            ></textarea>
                            <div className="bg-slate-50 p-3 border-t border-slate-100 flex justify-end">
                                <button 
                                    onClick={handleConsult}
                                    disabled={loading}
                                    className="bg-indigo-600 text-white px-5 py-2 rounded font-medium hover:bg-indigo-700 transition-colors flex items-center gap-2 text-sm disabled:opacity-70"
                                >
                                    {loading ? 'Consulting Knowledge Base...' : 'Submit Query'} <ICONS.Bot className="w-4 h-4"/>
                                </button>
                            </div>
                        </div>

                        {response && (
                            <div className="mt-6 bg-white rounded border border-slate-200 shadow-sm animate-fade-in">
                                <div className="bg-indigo-600 text-white px-4 py-2 text-sm font-bold rounded-t flex items-center gap-2">
                                     <ICONS.Bot className="w-4 h-4" /> Clinical Response
                                </div>
                                <div className="p-6 prose prose-sm prose-slate max-w-none text-slate-700">
                                    <div className="whitespace-pre-wrap font-sans leading-relaxed">{response}</div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};