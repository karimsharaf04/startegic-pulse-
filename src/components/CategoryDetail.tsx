import React from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, TrendingUp, ShieldAlert, CheckCircle2, Factory, PieChart, Layers, Globe, Zap } from 'lucide-react';
import { CATEGORIES } from '../data';
import { formatCurrency, formatCompactNumber, cn } from '../lib/utils';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const MOCK_TREND = [
  { month: 'Jan', spend: 4000000 },
  { month: 'Feb', spend: 3000000 },
  { month: 'Mar', spend: 5000000 },
  { month: 'Apr', spend: 4500000 },
  { month: 'May', spend: 6000000 },
  { month: 'Jun', spend: 5500000 },
];

export default function CategoryDetail({ id, onBack }: { id: string, onBack: () => void }) {
  const category = CATEGORIES.find(c => c.id === id) || CATEGORIES[0];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="bg-oc-bg min-h-screen"
    >
      {/* Detail Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="px-8 py-6 max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-lg transition-colors border border-slate-200 shadow-sm">
              <ChevronLeft size={20} />
            </button>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl font-display font-bold text-slate-900">{category.name}</h1>
                <span className={cn(
                  "text-[10px] font-bold px-2 py-0.5 rounded-full border",
                  category.quadrant === 'Strategic' ? "bg-oc-blue/5 text-oc-blue border-oc-blue/20" :
                  category.quadrant === 'Leverage' ? "bg-emerald-50 text-emerald-600 border-emerald-200" :
                  "bg-oc-orange/5 text-oc-orange border-oc-orange/20"
                )}>
                  {category.quadrant}
                </span>
              </div>
              <p className="text-sm text-slate-500 uppercase tracking-wider font-medium">{category.division} • {category.recommendedPlay}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-[10px] text-slate-400 font-bold uppercase">Mapping Confidence</p>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-emerald-600">{(category.confidence * 100).toFixed(0)}%</span>
                <CheckCircle2 size={14} className="text-emerald-500" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-8 space-y-8">
        {/* KPI Grid */}
        <div className="grid grid-cols-4 gap-6">
          <DetailKPI label="Annual Spend" value={formatCurrency(category.spend)} icon={<PieChart className="text-oc-blue" />} />
          <DetailKPI label="Supplier Mix" value={category.supplierCount} sub="High Dependency" icon={<Factory className="text-oc-orange" />} />
          <DetailKPI label="Project Span" value={category.projectCount} sub="Projects Served" icon={<Globe className="text-emerald-600" />} />
          <DetailKPI label="Standardization" value="Medium" sub="65% Identical Items" icon={<Layers className="text-purple-600" />} />
        </div>

        {/* Charts & Depth */}
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-8 dashboard-card p-6">
            <h3 className="text-base font-display font-bold mb-6">Spend Lifecycle (Last 6 Months)</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MOCK_TREND}>
                  <defs>
                    <linearGradient id="colorSpend" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#005696" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#005696" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} tickFormatter={(val) => `$${formatCompactNumber(val)}`} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    formatter={(val: number) => [formatCurrency(val), 'Spend']}
                  />
                  <Area type="monotone" dataKey="spend" stroke="#005696" strokeWidth={3} fillOpacity={1} fill="url(#colorSpend)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="col-span-4 space-y-6">
            <div className="dashboard-card p-6 bg-slate-900 text-white">
              <h3 className="text-base font-bold mb-4 flex items-center gap-2">
                <Zap size={18} className="text-oc-orange" />
                Strategic Play
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                Based on current concentration, recommend moving towards a "Master Service Agreement" with top 2 suppliers to leverage project-wide volume.
              </p>
              <div className="space-y-3">
                <ActionItem label="Consolidate Project Demand" completed />
                <ActionItem label="Standardize Specifications" />
                <ActionItem label="Qualify Tier 2 Backup" />
              </div>
            </div>

            <div className="dashboard-card p-6 border-rose-100 bg-rose-50/20">
              <h3 className="text-sm font-bold text-rose-900 flex items-center gap-2 mb-2">
                <ShieldAlert size={16} className="text-rose-500" />
                Risk Vector
              </h3>
              <p className="text-xs text-rose-700 leading-relaxed">
                45% of spend is tied to a single supplier with limited regional backup. Supply chain fragility is high for West Division projects.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function DetailKPI({ label, value, sub, icon }: { label: string, value: string | number, sub?: string, icon: React.ReactNode }) {
  return (
    <div className="dashboard-card p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">{label}</span>
        {icon}
      </div>
      <h3 className="text-2xl font-display font-bold text-slate-900 leading-none mb-1">{value}</h3>
      {sub && <p className="text-[10px] text-slate-500 font-medium uppercase">{sub}</p>}
    </div>
  );
}

function ActionItem({ label, completed }: { label: string, completed?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className={cn(
        "w-4 h-4 rounded border flex items-center justify-center",
        completed ? "bg-oc-orange border-oc-orange" : "border-white/20"
      )}>
        {completed && <CheckCircle2 size={10} className="text-white" />}
      </div>
      <span className={cn("text-xs", completed ? "text-white" : "text-slate-400")}>{label}</span>
    </div>
  );
}
