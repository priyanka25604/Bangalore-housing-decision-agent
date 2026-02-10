
import React, { useState, useEffect, useRef } from 'react';
import { HousingAgent } from './services/gemini_service';
import { UserInput, DecisionResult, AgentStep } from './types';
import { BANGALORE_LOCALITIES } from './constants';
import DecisionDashboard from './components/DecisionDashboard';

const App: React.FC = () => {
  const [view, setView] = useState<'input' | 'processing' | 'result'>('input');
  const [input, setInput] = useState<UserInput>({
    salary: 180000,
    budget: 9500000,
    officeLocation: 'Bellandur',
    currentRent: 42000
  });
  const [result, setResult] = useState<DecisionResult | null>(null);
  const [steps, setSteps] = useState<AgentStep[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [steps]);

  const runAnalysis = async (e: React.FormEvent) => {
    e.preventDefault();
    setView('processing');
    setSteps([]);
    
    const agent = new HousingAgent();
    try {
      const decision = await agent.run(input, (stepUpdate) => {
        setSteps(prev => [...prev, { ...stepUpdate, id: Math.random().toString(), timestamp: Date.now() }]);
      });
      setResult(decision);
      setView('result');
    } catch (err) {
      setSteps(prev => [...prev, { 
        id: 'err', 
        agent: 'Critic Agent', 
        message: 'Analysis failed. Please check your API key or connection.', 
        status: 'error', 
        timestamp: Date.now() 
      }]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50 px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <i className="fa-solid fa-house-laptop text-white text-lg"></i>
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">Bangalore Housing <span className="text-indigo-600">Agent</span></h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Powered by Gemini 3 Pro</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-500">
            <span className="flex items-center gap-2"><i className="fa-solid fa-check-circle text-emerald-500"></i> Localized Data</span>
            <span className="flex items-center gap-2"><i className="fa-solid fa-check-circle text-emerald-500"></i> Financial Models</span>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-6">
        {view === 'input' && (
          <div className="max-w-2xl mx-auto py-12">
            <div className="bg-white rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
              <div className="bg-slate-900 p-8 text-white">
                <h2 className="text-2xl font-bold">Financial Profile</h2>
                <p className="text-slate-400 mt-1 text-sm">Tell us about your budget and workspace to begin the analysis.</p>
              </div>
              
              <form onSubmit={runAnalysis} className="p-8 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                      <i className="fa-solid fa-wallet text-indigo-500"></i> Monthly Salary
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">₹</span>
                      <input 
                        type="number" 
                        value={input.salary}
                        onChange={e => setInput({...input, salary: Number(e.target.value)})}
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                      <i className="fa-solid fa-piggy-bank text-indigo-500"></i> Purchase Budget
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">₹</span>
                      <input 
                        type="number" 
                        value={input.budget}
                        onChange={e => setInput({...input, budget: Number(e.target.value)})}
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                    <i className="fa-solid fa-building text-indigo-500"></i> Office Location
                  </label>
                  <select 
                    value={input.officeLocation}
                    onChange={e => setInput({...input, officeLocation: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all appearance-none"
                  >
                    {BANGALORE_LOCALITIES.map(loc => (
                      <option key={loc.name} value={loc.name}>{loc.name}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                    <i className="fa-solid fa-receipt text-indigo-500"></i> Current Rent (Optional)
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">₹</span>
                    <input 
                      type="number" 
                      value={input.currentRent}
                      onChange={e => setInput({...input, currentRent: Number(e.target.value)})}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-lg shadow-xl shadow-indigo-100 transition-all flex items-center justify-center gap-3 active:scale-[0.98]"
                >
                  Start Agentic Analysis <i className="fa-solid fa-arrow-right"></i>
                </button>
              </form>
            </div>
          </div>
        )}

        {view === 'processing' && (
          <div className="max-w-3xl mx-auto py-12 space-y-8">
            <div className="text-center space-y-3">
              <div className="inline-block px-4 py-1 bg-indigo-100 text-indigo-600 rounded-full text-[10px] font-bold uppercase tracking-widest animate-pulse">
                Agents are thinking
              </div>
              <h2 className="text-3xl font-bold text-slate-900">Conducting Market Research</h2>
              <p className="text-slate-500 max-w-md mx-auto">The agents are cross-referencing your budget with current Bangalore market data, traffic patterns, and risk matrices.</p>
            </div>

            <div className="bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-800">
              <div className="bg-slate-800 px-6 py-3 border-b border-slate-700 flex justify-between items-center">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                </div>
                <div className="text-[10px] font-mono text-slate-500 flex items-center gap-2 uppercase tracking-widest">
                  <span className="animate-spin h-2 w-2 border-t border-indigo-400 rounded-full"></span> Live Pipeline
                </div>
              </div>
              <div 
                ref={scrollRef}
                className="p-8 space-y-4 h-[400px] overflow-y-auto font-mono text-sm scroll-smooth"
              >
                {steps.map((step) => (
                  <div key={step.id} className="flex gap-4 group animate-in slide-in-from-bottom-2 duration-300">
                    <span className="text-slate-600 shrink-0">[{new Date(step.timestamp).toLocaleTimeString([], { hour12: false })}]</span>
                    <span className={`font-bold shrink-0 ${
                      step.agent === 'Planner' ? 'text-blue-400' :
                      step.agent === 'Data Agent' ? 'text-emerald-400' :
                      step.agent === 'Finance Agent' ? 'text-purple-400' :
                      'text-amber-400'
                    }`}>{step.agent}:</span>
                    <span className="text-slate-300">{step.message}</span>
                  </div>
                ))}
                <div className="flex gap-4 animate-pulse">
                  <span className="text-slate-600 shrink-0">[{new Date().toLocaleTimeString([], { hour12: false })}]</span>
                  <span className="text-indigo-400 font-bold shrink-0">System:</span>
                  <span className="text-slate-500 italic">Processing next node in reasoning graph...</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {view === 'result' && result && (
          <div className="animate-in fade-in zoom-in-95 duration-500">
            <DecisionDashboard 
              data={result} 
              onReset={() => setView('input')} 
            />
          </div>
        )}
      </main>

      <footer className="py-12 border-t border-slate-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-6 text-center space-y-4">
          <div className="flex justify-center gap-6 text-slate-400 text-sm">
            <span>Locality Data: Real-time API</span>
            <span>Logic: LangGraph Nodes</span>
            <span>Model: Gemini 3 Pro</span>
          </div>
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">
            Disclaimer: This is an AI-driven simulation. Consult a financial advisor for major investments.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
