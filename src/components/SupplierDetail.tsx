import React from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Building2, Package, Globe, ShieldAlert, CheckCircle2, TrendingUp, DollarSign, List } from 'lucide-react';
import { SUPPLIERS, CATEGORIES } from '../data';
import { formatCurrency, cn } from '../lib/utils';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

export default function SupplierDetail({ id, onBack }: { id: string, onBack: () => void }) {
  const supplier = SUPPLIERS.find(s => s.id === id) || SUPPLIERS[0];
  
  const categoryData = supplier.categories.map(catName => {
    const cat = CATEGORIES.find(c => c.name === catName);
    return { name: catName, value: cat?.spend || 0 };
  });

  const COLORS = ['#005696', '#f36c21', '#10b981', '#94a3b8'];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-oc-bg min-h-screen pb-32"
    >
      <div className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-lg transition-colors border border-slate-200 shadow-sm">
              <ChevronLeft size={20} />
            </button>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl font-display font-bold text-slate-900">{supplier.name}</h1>
                <span className={cn(
                  "oc-pill",
                  supplier.dependency === 'Critical' ? "oc-pill-orange bg-oc-orange/5" : "oc-pill-blue bg-oc-blue/5"
                )}>
                  {supplier.dependency} Dependency
                </span>
              </div>
              <p className="text-sm text-slate-500 uppercase tracking-wider font-medium">Global Supplier Intelligence • {supplier.projects} Projects Served</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-8 space-y-8">
        <div className="grid grid-cols-4 gap-6">
          <SupplierKPI label="Total Account Spend" value={formatCurrency(supplier.spend)} icon={<DollarSign className="text-oc-blue" />} />
          <SupplierKPI label="Project Footprint" value={`${(supplier.projectSpread * 100).toFixed(0)}%`} sub="Geographic Reach" icon={<Globe className="text-oc-blue" />} />
          <SupplierKPI label="Categories Served" value={supplier.categories.length} sub="Scope Diversity" icon={<List className="text-oc-blue" />} />
          <SupplierKPI label="Strategic Exposure" value={`${(supplier.strategicExposure * 100).toFixed(0)}%`} sub="High Importance" icon={<Building2 className="text-oc-orange" />} />
        </div>

        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-7 oc-card p-8">
            <h3 className="text-base font-display font-bold mb-6">Spend Mix by Category</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={110}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="col-span-5 space-y-6">
            <div className="oc-card p-6 bg-slate-900 text-white ring-1 ring-white/10">
              <h3 className="text-base font-bold mb-4 flex items-center gap-2">
                <ShieldAlert size={18} className="text-oc-orange" />
                Exposure Analysis
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-6">
                Supplier is heavily embedded in civil foundations. A disruption here would affect <span className="text-white font-bold">{supplier.projects} projects</span> across the portfolio.
              </p>
              <div className="space-y-3">
                <RiskFactor label="Financial Stability" score="High" />
                <RiskFactor label="Quality Compliance" score="Med" />
                <RiskFactor label="Operational Delivery" score="High" />
              </div>
            </div>

            <div className="oc-card p-6">
               <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4">Action Status</h3>
               <div className="flex items-center gap-3 text-sm font-medium text-slate-700">
                 <CheckCircle2 size={18} className="text-emerald-500" />
                 Master Agreement Verified (Exp: 2025)
               </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function SupplierKPI({ label, value, sub, icon }: { label: string, value: string | number, sub?: string, icon: React.ReactNode }) {
  return (
    <div className="oc-card p-5 border-b-4 border-b-slate-100 hover:border-b-oc-blue">
      <div className="flex items-center justify-between mb-3 text-slate-400">
        <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
        {icon}
      </div>
      <h3 className="text-2xl font-display font-bold text-slate-900 mb-1">{value}</h3>
      {sub && <p className="text-[10px] text-slate-500 font-medium uppercase">{sub}</p>}
    </div>
  );
}

function RiskFactor({ label, score }: { label: string, score: string }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-white/5">
      <span className="text-xs text-slate-400">{label}</span>
      <span className={cn(
        "text-[10px] font-bold px-2 py-0.5 rounded",
        score === 'High' ? "bg-emerald-500/20 text-emerald-400" : "bg-oc-orange/20 text-oc-orange"
      )}>
        {score} Trust
      </span>
    </div>
  );
}
