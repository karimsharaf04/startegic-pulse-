import React from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Info, Package, DollarSign, Database, ShieldCheck, ArrowRight, Layers } from 'lucide-react';
import { ITEMS } from '../data';
import { formatCurrency, cn } from '../lib/utils';

export default function ItemDetail({ id, onBack }: { id: string, onBack: () => void }) {
  const item = ITEMS.find(i => i.id === id) || ITEMS[0];

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-oc-bg min-h-screen pb-32"
    >
      <div className="oc-header shadow-sm bg-white">
        <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-lg transition-colors border border-slate-200">
              <ChevronLeft size={20} />
            </button>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-xl font-display font-bold text-slate-900">{item.code}</h1>
                <span className="text-[10px] bg-slate-100 border border-slate-200 px-2 py-0.5 rounded font-bold text-slate-500 uppercase">Canonical Match</span>
              </div>
              <p className="text-sm text-slate-500 font-medium">{item.description}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <button className="oc-pill oc-pill-orange">Standardize Spec</button>
             <button className="oc-pill">Audit Trail</button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-8 space-y-8">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-4 space-y-6">
            <div className="oc-card p-6 border-t-4 border-t-oc-blue">
               <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Item Identity</h3>
               <div className="space-y-4">
                 <IdentityField label="Taxon Category" value={item.category} />
                 <IdentityField label="Avg Unit Price" value={formatCurrency(item.unitPrice)} />
                 <IdentityField label="Annual Volume" value={formatCurrency(item.spend)} />
                 <IdentityField label="Project Spread" value={`${item.projects} Sites`} />
               </div>
            </div>

            <div className="oc-card p-6 bg-oc-blue text-white">
              <div className="flex items-center gap-2 mb-4">
                <ShieldCheck size={18} className="text-oc-orange" />
                <h4 className="text-sm font-bold uppercase tracking-tight">Intelligence Note</h4>
              </div>
              <p className="text-xs text-white/70 leading-relaxed">
                This item is common across 85% of civil projects. Centralizing the procurement strategy for this code is <span className="text-white font-bold uppercase">Priority High</span>.
              </p>
            </div>
          </div>

          <div className="col-span-8 space-y-8">
             <div className="oc-card p-8">
               <h3 className="text-base font-display font-bold mb-6 flex items-center justify-between">
                 Supplier Availability
                 <Database size={16} className="text-slate-300" />
               </h3>
               <div className="space-y-3">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-xl hover:border-oc-blue/30 transition-all cursor-pointer group">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-xs font-bold text-oc-blue shadow-sm">SUP</div>
                        <div>
                          <p className="text-sm font-bold text-slate-800">Supplier Option {i}</p>
                          <p className="text-[10px] text-slate-400 uppercase font-medium">Verified Active • Lead Time: 48h</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-mono font-bold text-slate-700">{formatCurrency(item.unitPrice * (1 + i * 0.05))}</p>
                        <p className="text-[10px] text-emerald-600 font-bold uppercase">Standard Match</p>
                      </div>
                    </div>
                  ))}
               </div>
             </div>

             <div className="oc-card p-8 bg-slate-50/50 border-dashed">
                <h3 className="text-base font-display font-bold mb-4 flex items-center gap-2">
                  <Layers size={18} className="text-oc-blue" />
                  Substitute Candidates
                </h3>
                <p className="text-xs text-slate-500 mb-6">Near-duplicate items detected in legacy PO history:</p>
                <div className="grid grid-cols-2 gap-4">
                   <div className="p-4 bg-white border border-slate-100 rounded-xl shadow-sm hover:shadow-md transition-all cursor-not-allowed grayscale">
                      <p className="text-[10px] text-slate-400 font-bold mb-1">CODE: OLD-CONC-01</p>
                      <p className="text-xs font-medium text-slate-700">35MPa Wet Mix Concrete (Legacy)</p>
                   </div>
                   <div className="p-4 bg-white border border-slate-100 rounded-xl shadow-sm hover:shadow-md transition-all cursor-not-allowed grayscale">
                      <p className="text-[10px] text-slate-400 font-bold mb-1">CODE: 40MPA-SPECIAL</p>
                      <p className="text-xs font-medium text-slate-700">Over-spec alternate item</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function IdentityField({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
      <span className="text-[11px] text-slate-400 font-bold uppercase tracking-widest">{label}</span>
      <span className="text-sm font-bold text-slate-700">{value}</span>
    </div>
  );
}
