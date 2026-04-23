import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, TrendingUp, Info, ChevronRight, Zap, AlertTriangle, ArrowUpRight } from 'lucide-react';
import { CATEGORIES, SUPPLIERS } from '../data';
import { formatCurrency, formatCompactNumber, cn } from '../lib/utils';
import StrategicFingerprint from './StrategicFingerprint';

const KPI_STATS = [
  { label: 'Total Civil Spend', value: '$124.5M', delta: '+8.2%', meta: 'vs 2023' },
  { label: 'Supplier Exposure', value: '412', delta: '-12', meta: 'Vendor Count' },
  { label: 'Mapped Coverage', value: '94.2%', delta: 'High', meta: 'Data Quality' },
  { label: 'Strategic Share', value: '18', delta: '+3', meta: 'Categories' },
];

export default function Overview({ onCategoryDetail }: { onCategoryDetail: (id: string) => void }) {
  return (
    <div className="p-8 space-y-10">
      {/* Strategic Header & Filters */}
      <section className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-3xl font-display font-bold text-slate-900 tracking-tight">Civil Strategy Cockpit</h2>
            <p className="text-sm text-slate-500 font-medium">Strategic procurement positioning for Q2 2024</p>
          </div>
          <div className="flex items-center gap-3">
             <div className="flex items-center bg-white border border-slate-200 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-oc-blue/20 transition-all">
                <Search size={14} className="text-slate-400 mr-2" />
                <input type="text" placeholder="Quick search categories..." className="bg-transparent border-none outline-none text-xs font-semibold w-48" />
             </div>
             <button className="oc-pill oc-pill-blue flex items-center gap-2 py-2 px-4 shadow-sm">
                <Filter size={14} />
                Refine Views
             </button>
          </div>
        </div>

        {/* KPI Ribbon - Market Pulse Style */}
        <div className="grid grid-cols-4 gap-6">
          {KPI_STATS.map((kpi, idx) => (
            <motion.div 
              key={kpi.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="oc-card p-6 flex flex-col group cursor-pointer hover:bg-slate-50/50"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{kpi.label}</span>
                <Info size={12} className="text-slate-200 group-hover:text-oc-blue transition-colors" />
              </div>
              <div className="flex items-end justify-between">
                <h3 className="text-2xl font-display font-bold text-slate-900">{kpi.value}</h3>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-emerald-600">{kpi.delta}</p>
                  <p className="text-[10px] font-medium text-slate-400 tracking-tighter">{kpi.meta}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Floating Strategy Section */}
      <section className="grid grid-cols-12 gap-8 items-start">
        {/* Herp Visualization */}
        <div className="col-span-8 oc-card p-8 min-h-[500px] flex flex-col relative overflow-hidden bg-white">
          <div className="absolute top-0 right-0 p-8">
             <div className="flex items-center gap-2 bg-slate-50 border border-slate-100 rounded-full px-3 py-1">
               <div className="w-1.5 h-1.5 bg-oc-orange rounded-full animate-pulse" />
               <span className="text-[10px] font-bold text-slate-500 uppercase">Live Stratification</span>
             </div>
          </div>
          <div className="mb-10">
            <h3 className="text-xl font-display font-bold text-slate-900 tracking-tight">Strategic Fingerprint</h3>
            <p className="text-xs text-slate-500 font-medium">Positioning Readiness by Supply & Demand Power</p>
          </div>
          
          <div className="flex-1 min-h-[350px]">
            <StrategicFingerprint onCategoryClick={onCategoryDetail} />
          </div>
        </div>

        {/* Side Context Panels */}
        <div className="col-span-4 space-y-6">
          <div className="oc-card p-6 border-l-4 border-oc-orange">
             <div className="flex items-center gap-3 mb-4">
               <div className="p-2 bg-oc-orange/10 rounded-lg text-oc-orange">
                 <Zap size={18} />
               </div>
               <h4 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Active Opportunity</h4>
             </div>
             <p className="text-xs text-slate-600 leading-relaxed font-normal mb-6">
                Potential consolidation detected in <span className="font-bold">Ready-Mix Concrete</span> for Egypt West. Aggregating project volumes could yield a <span className="text-emerald-600 font-bold">5.4%</span> cost reduction.
             </p>
             <button className="w-full py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest text-oc-orange border border-oc-orange hover:bg-oc-orange hover:text-white transition-all">
                Review Action Playbook
             </button>
          </div>

          <div className="oc-card p-6">
             <h4 className="text-sm font-bold text-slate-900 mb-6 flex items-center justify-between">
                Supplier Exposure
                <TrendingUp size={16} className="text-oc-blue" />
             </h4>
             <div className="space-y-6">
                {SUPPLIERS.map(s => (
                  <div key={s.id} className="group cursor-pointer">
                    <div className="flex items-center justify-between mb-2">
                       <span className="text-xs font-bold text-slate-700 uppercase">{s.name}</span>
                       <span className="text-xs font-mono font-bold text-oc-blue">{formatCompactNumber(s.spend)}</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                       <div className="h-full bg-oc-blue" style={{ width: '45%' }} />
                    </div>
                  </div>
                ))}
             </div>
             <button className="w-full mt-8 py-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-oc-blue transition-colors">
                View Full Exposure Matrix
             </button>
          </div>
        </div>
      </section>

      {/* Category Action Table */}
      <section className="oc-card">
        <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
          <div>
            <h3 className="text-lg font-display font-bold text-slate-900 tracking-tight">Category Action Surface</h3>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mt-1">Operational Engagement Board</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="oc-pill oc-pill-blue">Export Sheet</button>
            <button className="oc-pill">Audit Log</button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white text-slate-400 text-[10px] uppercase tracking-widest font-bold">
                <th className="px-8 py-4 border-b border-slate-100 font-bold">Civil Taxonomy</th>
                <th className="px-8 py-4 border-b border-slate-100 font-bold">Spend Profile</th>
                <th className="px-8 py-4 border-b border-slate-100 font-bold">Stratification</th>
                <th className="px-8 py-4 border-b border-slate-100 font-bold">Action Play</th>
                <th className="px-8 py-4 border-b border-slate-100 font-bold">Pulse</th>
                <th className="px-8 py-4 border-b border-slate-100 font-bold"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {CATEGORIES.map(cat => (
                <tr 
                  key={cat.id} 
                  className="hover:bg-oc-blue/[0.01] cursor-pointer group transition-all"
                  onClick={() => onCategoryDetail(cat.id)}
                >
                  <td className="px-8 py-5">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-slate-900 group-hover:text-oc-blue transition-colors">{cat.name}</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase mt-0.5">{cat.division}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-sm font-mono font-bold text-slate-700">{formatCurrency(cat.spend)}</td>
                  <td className="px-8 py-5">
                    <span className={cn(
                      "oc-pill",
                      cat.quadrant === 'Strategic' ? "oc-pill-blue" :
                      cat.quadrant === 'Leverage' ? "border-emerald-500 text-emerald-600" :
                      cat.quadrant === 'Bottleneck' ? "oc-pill-orange" : "border-slate-300 text-slate-400"
                    )}>
                      {cat.quadrant}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-700">{cat.recommendedPlay}</span>
                      <span className="text-[10px] text-slate-400 font-medium">Confidence: {(cat.confidence * 100).toFixed(0)}%</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-1.5">
                       <div className={cn("w-2 h-2 rounded-full",
                         cat.status === 'Critical' ? "bg-rose-500 animate-pulse" :
                         cat.status === 'Optimization' ? "bg-oc-orange" : "bg-emerald-500"
                       )} />
                       <span className="text-xs font-bold uppercase tracking-tight text-slate-500">{cat.status}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-300 group-hover:text-oc-blue transition-all">
                      <ChevronRight size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Opportunity & Risk - Redesigned to be dense and integrated */}
      <div className="grid grid-cols-2 gap-8">
        <div className="oc-card bg-emerald-50/20 border-emerald-100">
           <div className="p-6 border-b border-emerald-100 flex items-center justify-between">
              <h3 className="text-sm font-bold text-emerald-900 uppercase tracking-widest flex items-center gap-2">
                <ArrowUpRight size={16} />
                Yield Opportunities
              </h3>
              <button className="text-[10px] font-bold text-emerald-600 underline">Apply All</button>
           </div>
           <div className="p-6 space-y-4">
              <MinimalAction label="Supplier Bundling" impact="+12%" context="Concrete Portfolio" />
              <MinimalAction label="Spec Standardization" impact="+8%" context="Aggregates Cairo" />
              <MinimalAction label="Volume Guarantee" impact="+5%" context="Steel Reinforcements" />
           </div>
        </div>

        <div className="oc-card bg-rose-50/20 border-rose-100">
           <div className="p-6 border-b border-rose-100 flex items-center justify-between">
              <h3 className="text-sm font-bold text-rose-900 uppercase tracking-widest flex items-center gap-2">
                <AlertTriangle size={16} />
                Exposure Flags
              </h3>
              <button className="text-[10px] font-bold text-rose-600 underline">Dismiss</button>
           </div>
           <div className="p-6 space-y-4">
              <MinimalAction label="Single Source Risk" impact="High" context="Specialized Chemicals" isRisk />
              <MinimalAction label="Cost Inflation" impact="Medium" context="Sheet Metals Q4" isRisk />
              <MinimalAction label="Contract Expiring" impact="Alert" context="Regional Logistics" isRisk />
           </div>
        </div>
      </div>
    </div>
  );
}

function MinimalAction({ label, impact, context, isRisk }: { label: string, impact: string, context: string, isRisk?: boolean }) {
  return (
    <div className="flex items-center justify-between group cursor-pointer">
       <div className="flex flex-col">
         <span className="text-xs font-bold text-slate-800">{label}</span>
         <span className="text-[10px] text-slate-400 font-medium uppercase tracking-tighter">{context}</span>
       </div>
       <span className={cn(
         "text-[10px] font-bold px-2 py-0.5 rounded-md",
         isRisk ? "bg-rose-100 text-rose-600" : "bg-emerald-100 text-emerald-600"
       )}>
         {impact}
       </span>
    </div>
  );
}
