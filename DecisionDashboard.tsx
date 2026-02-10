
import React from 'react';
import { DecisionResult } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface DashboardProps {
  data: DecisionResult;
  onReset: () => void;
}

const DecisionDashboard: React.FC<DashboardProps> = ({ data, onReset }) => {
  const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444'];

  const chartData = [
    { name: 'Estimated EMI', value: data.financialSummary.emiEstimate },
    { name: 'Rent Savings', value: data.financialSummary.monthlySavingsIfRenting }
  ];

  return (
    <div className="space-y-8 py-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Top Header Card */}
      <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="space-y-2 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3">
             <span className="text-slate-500 font-bold text-sm uppercase tracking-widest">Final Agent Verdict</span>
             <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-bold">Confidence: {(data.confidence * 100).toFixed(0)}%</span>
          </div>
          <h1 className={`text-6xl font-black ${data.verdict === 'BUY' ? 'text-emerald-600' : 'text-orange-600'}`}>
            {data.verdict}
          </h1>
        </div>
        
        <div className="flex gap-4">
          <div className="text-center px-6 border-r border-slate-100">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Break-even</p>
            <p className="text-2xl font-bold text-slate-800">{data.financialSummary.breakEvenYears}Y</p>
          </div>
          <div className="text-center px-6">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Monthly EMI</p>
            <p className="text-2xl font-bold text-slate-800">₹{(data.financialSummary.emiEstimate / 1000).toFixed(1)}k</p>
          </div>
        </div>

        <button 
          onClick={onReset}
          className="px-8 py-3 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
        >
          New Analysis
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Reasoning - Main Content */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-[2rem] shadow-lg shadow-slate-100 border border-slate-100">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
              <i className="fa-solid fa-brain text-indigo-600"></i> Agent Reasoning
            </h2>
            <p className="text-slate-600 leading-relaxed text-lg italic border-l-4 border-indigo-500 pl-6 py-2">
              "{data.reasoning}"
            </p>
          </div>

          <div className="bg-white p-8 rounded-[2rem] shadow-lg shadow-slate-100 border border-slate-100">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-3 text-slate-800">
              <i className="fa-solid fa-map-location-dot text-emerald-600"></i> Locality Recommendations
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.recommendedLocalities.map((loc, i) => (
                <div key={loc.name} className="p-5 bg-slate-50 rounded-2xl border border-slate-100 hover:border-indigo-200 transition-all group">
                  <div className="flex justify-between items-start mb-3">
                    <span className="w-8 h-8 bg-indigo-600 text-white flex items-center justify-center rounded-lg font-bold text-xs">
                      #{i + 1}
                    </span>
                    <span className="text-xs font-bold text-indigo-600">{(loc.suitabilityScore * 10).toFixed(1)} Match</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{loc.name}</h3>
                  <p className="text-sm text-slate-500 mt-1 flex items-center gap-2">
                    <i className="fa-solid fa-car-side text-slate-400"></i> {loc.commuteMinutes}m to office
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar - Financials & Risks */}
        <div className="space-y-8">
          <div className="bg-slate-900 p-8 rounded-[2rem] text-white shadow-2xl">
            <h2 className="text-lg font-bold mb-6 flex items-center gap-3">
              <i className="fa-solid fa-chart-pie text-indigo-400"></i> Financial Mix
            </h2>
            <div className="h-48 mb-6">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', background: '#1e293b', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-400">EMI Outgo</span>
                <span className="font-bold">₹{data.financialSummary.emiEstimate.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-400">Monthly Savings</span>
                <span className="font-bold text-emerald-400">₹{data.financialSummary.monthlySavingsIfRenting.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2rem] shadow-lg shadow-slate-100 border border-slate-100">
            <h2 className="text-lg font-bold mb-6 flex items-center gap-3">
              <i className="fa-solid fa-triangle-exclamation text-amber-500"></i> Risk Factors
            </h2>
            <div className="space-y-4">
              {data.riskFlags.map((risk, i) => (
                <div key={i} className="flex gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className={`shrink-0 w-2 h-2 rounded-full mt-2 ${
                    risk.severity === 'HIGH' ? 'bg-rose-500 animate-pulse' : 
                    risk.severity === 'MEDIUM' ? 'bg-amber-500' : 'bg-blue-500'
                  }`} />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{risk.type}</h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{risk.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DecisionDashboard;
