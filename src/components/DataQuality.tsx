import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, AlertCircle, RefreshCw, Database, CheckCircle2, ChevronRight, Filter, Search } from 'lucide-react';
import { QUALITY_STATS } from '../data';
import { cn } from '../lib/utils';

export default function DataQuality() {
  return (
    <div className="p-8 space-y-10">
      <section className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-3xl font-display font-bold text-slate-900 tracking-tight">Mapping & Data Quality</h2>
            <p className="text-sm text-slate-500 font-medium">Coverage metrics and classification confidence review</p>
          </div>
          <div className="flex items-center gap-3">
             <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-full text-xs font-bold text-oc-blue shadow-sm hover:bg-slate-50 transition-all">
                <RefreshCw size={14} />
                Trigger AI Re-scan
             </button>
             <button className="oc-pill oc-pill-orange py-2 px-6 shadow-sm shadow-oc-orange/20">Audit Trail</button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-6">
           <QualityCard label="Mapped Spend" value={`${(QUALITY_STATS.mappedSpendCoverage * 100).toFixed(1)}%`} status="Success" />
           <QualityCard label="Item Match Rate" value={`${(QUALITY_STATS.mappedItemCoverage * 100).toFixed(0)}%`} status="Success" />
           <QualityCard label="Unmatched Items" value={QUALITY_STATS.unmatchedItemsCount} status="Alert" />
           <QualityCard label="Critical Flags" value={QUALITY_STATS.lowConfidenceCount} status="Critical" />
        </div>
      </section>

      <section className="grid grid-cols-12 gap-8">
        <div className="col-span-8 oc-card">
           <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between">
             <h3 className="text-lg font-display font-bold text-slate-900">Review Queue</h3>
             <div className="flex items-center gap-4">
                <div className="relative">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="text" placeholder="Filter queue..." className="pl-9 pr-4 py-1.5 bg-slate-100 border-none rounded-lg text-xs outline-none w-48" />
                </div>
                <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400"><Filter size={16} /></button>
             </div>
           </div>
           <div className="overflow-x-auto">
             <table className="w-full text-left">
               <thead>
                 <tr className="bg-slate-50/50 text-[10px] text-slate-400 uppercase tracking-widest font-bold">
                   <th className="px-8 py-4 border-b border-slate-100">Legacy ID / Desc</th>
                   <th className="px-8 py-5 border-b border-slate-100">Candidate Categorization</th>
                   <th className="px-8 py-4 border-b border-slate-100 text-center">AI Confidence</th>
                   <th className="px-8 py-4 border-b border-slate-100"></th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-100">
                 {[1, 2, 3, 4, 5].map(i => (
                   <tr key={i} className="hover:bg-oc-blue/[0.01] cursor-pointer group transition-all">
                     <td className="px-8 py-5">
                        <div className="flex flex-col">
                           <span className="text-sm font-bold text-slate-800">CIV-MAT-{(1000 + i)}</span>
                           <span className="text-[10px] text-slate-400 uppercase font-medium">Raw: Generic Concrete Admix 1L</span>
                        </div>
                     </td>
                     <td className="px-8 py-5">
                        <div className="flex flex-col">
                           <span className="text-xs font-bold text-slate-700">Specialized Waterproofing</span>
                           <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-tighter">Matched to Master Item i3</span>
                        </div>
                     </td>
                     <td className="px-8 py-5 text-center">
                        <span className="text-[10px] font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full ring-1 ring-slate-200">{(90 - i * 5)}%</span>
                     </td>
                     <td className="px-8 py-5 text-right">
                        <button className="oc-pill oc-pill-blue py-1 text-[9px] group-hover:bg-oc-blue group-hover:text-white transition-all">Approve</button>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
        </div>

        <div className="col-span-4 space-y-6">
           <div className="oc-card p-6 bg-slate-900 text-white shadow-xl shadow-oc-blue/10 border-none">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-oc-blue border border-white/20">
                   <Database size={20} />
                </div>
                <div>
                   <h3 className="text-sm font-bold uppercase tracking-tight">System Status</h3>
                   <p className="text-[10px] text-white/40 uppercase font-medium">Master Data Health</p>
                </div>
              </div>
              <div className="space-y-4">
                 <StatusProgress label="Item Matching" value={92} />
                 <StatusProgress label="Pricing Variance" value={78} />
                 <StatusProgress label="Supplier Canonicalization" value={96} />
              </div>
           </div>

           <div className="oc-card p-6 border-l-4 border-l-oc-orange">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Governance Alert</h4>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Detected <span className="text-oc-orange font-bold">12 duplicate supplier identities</span> in civil materials division. Mapping accuracy may be compromised for spend aggregation.
              </p>
           </div>
        </div>
      </section>
    </div>
  );
}

function QualityCard({ label, value, status }: { label: string, value: string | number, status: 'Success' | 'Alert' | 'Critical' }) {
  return (
    <div className="oc-card p-6 flex flex-col justify-between group cursor-pointer hover:border-oc-blue transition-all">
       <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</span>
          <div className={cn("w-2 h-2 rounded-full",
            status === 'Success' ? "bg-emerald-500" : status === 'Alert' ? "bg-oc-orange" : "bg-rose-500"
          )} />
       </div>
       <h3 className="text-3xl font-display font-bold text-slate-900 group-hover:text-oc-blue transition-colors">{value}</h3>
    </div>
  );
}

function StatusProgress({ label, value }: { label: string, value: number }) {
  return (
    <div className="space-y-1.5">
       <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-tight text-white/60">
          <span>{label}</span>
          <span>{value}%</span>
       </div>
       <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${value}%` }}
            transition={{ duration: 1 }}
            className="h-full bg-oc-orange" 
          />
       </div>
    </div>
  );
}
