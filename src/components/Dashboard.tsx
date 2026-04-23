import React, { useState } from 'react';
import { LayoutDashboard, Users, Box, BarChart3, ChevronRight, Search, Filter, Bell, User, LayoutGrid, AlertTriangle, TrendingUp, HelpCircle, ShieldCheck, Zap, ArrowUpRight, ArrowDownRight, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CATEGORIES, SUPPLIERS } from '../data';
import { formatCurrency, formatCompactNumber, cn } from '../lib/utils';
import StrategicFingerprint from './StrategicFingerprint';
import CategoryDetail from './CategoryDetail';

const KPI_CARDS = [
  { label: 'Total Civil Spend', value: '$84.2M', change: '+12%', type: 'positive' },
  { label: 'Supplier Count', value: '342', change: '-4', type: 'negative' },
  { label: 'Category Count', value: '48', change: '0', type: 'neutral' },
  { label: 'Project Coverage', value: '92%', change: '+5%', type: 'positive' },
  { label: 'Strategic Categories', value: '12', change: '+2', type: 'positive' },
];

export default function Dashboard() {
  const [activeView, setActiveView] = useState<'main' | 'category' | 'supplier'>('main');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showOpportunity, setShowOpportunity] = useState(false);
  const [showRisk, setShowRisk] = useState(false);

  const handleCategoryClick = (id: string) => {
    setSelectedId(id);
    setActiveView('category');
  };

  const handleBack = () => {
    setActiveView('main');
    setSelectedId(null);
  };

  return (
    <div className="flex bg-oc-bg min-h-screen text-slate-900 overflow-hidden">
      <AnimatePresence mode="wait">
        {activeView === 'category' && selectedId ? (
          <CategoryDetail key="detail" id={selectedId} onBack={handleBack} />
        ) : (
          <motion.div 
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-1 min-w-0"
          >
            {/* Sidebar Navigation */}
            <aside className="w-64 sidebar-gradient text-white flex flex-col fixed inset-y-0 z-50 shadow-2xl">
              <div className="p-6">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center p-1 shadow-inner overflow-hidden">
                    <img src="https://orascom.com/wp-content/themes/orascom/assets/images/logo.png" alt="OC" className="w-full h-auto" />
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-sm leading-tight tracking-tight uppercase">OC STRATEGY</h2>
                    <p className="text-[10px] text-white/50 font-medium uppercase tracking-widest leading-none mt-1">Civil Cockpit</p>
                  </div>
                </div>

                <nav className="space-y-1">
                  <NavItem icon={<LayoutDashboard size={18} />} label="Executive Cockpit" active={activeView === 'main'} onClick={() => setActiveView('main')} />
                  <NavItem icon={<Box size={18} />} label="Category Strategy" active={activeView === 'category'} onClick={() => setActiveView('category')} />
                  <NavItem icon={<Users size={18} />} label="Supplier Exposure" active={activeView === 'supplier'} onClick={() => setActiveView('supplier')} />
                  <NavItem icon={<TrendingUp size={18} />} label="Benchmarking" />
                  <NavItem icon={<Layers size={18} />} label="Item Governance" />
                </nav>
              </div>
              
              <div className="mt-auto p-6 space-y-4">
                <div className="bg-white/10 rounded-xl p-4 border border-white/5">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-[10px] font-bold text-white/80 uppercase">Data Quality</h4>
                    <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded text-white/80">92%</span>
                  </div>
                  <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-oc-orange w-[92%]" />
                  </div>
                  <p className="text-[9px] text-white/30 mt-2 flex items-center gap-1.5 uppercase font-medium">
                    <ShieldCheck size={10} className="text-emerald-400" />
                    Verified Mapping
                  </p>
                </div>
                <div className="flex items-center gap-3 bg-black/20 p-3 rounded-xl border border-white/5">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                    <User size={14} className="text-white/70" />
                  </div>
                  <div className="text-[11px]">
                    <p className="font-bold text-white/90">Karim Sharaf</p>
                    <p className="text-white/40 uppercase tracking-widest">Procurement Admin</p>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Content Area */}
            <main className="ml-64 flex-1 flex flex-col min-w-0">
              {/* Header / Command Bar */}
              <header className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-slate-200 z-40 px-8 py-4 flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="flex items-center bg-slate-100 rounded-lg px-4 py-2 border border-slate-200 min-w-[300px] transition-all focus-within:ring-2 focus-within:ring-oc-blue/20">
                    <Search size={16} className="text-slate-400 mr-2" />
                    <input type="text" placeholder="Search strategy board..." className="bg-transparent border-none outline-none text-sm w-full font-medium" />
                  </div>
                  <div className="h-6 w-px bg-slate-200" />
                  <div className="flex items-center gap-3">
                    <FilterButton label="2024 Scope" />
                    <FilterButton label="Mapped Only" />
                    <FilterButton label="Top 50 Categories" />
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors group relative">
                    <Bell size={20} className="text-slate-500 group-hover:text-oc-blue transition-colors" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-oc-orange rounded-full border-2 border-white shadow-sm" />
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-oc-blue text-white text-sm font-bold rounded-lg hover:bg-oc-blue-dark transition-all transform active:scale-95 shadow-lg shadow-oc-blue/20">
                    Generate Quarterly Review
                  </button>
                </div>
              </header>

              {/* Dashboard Content */}
              <div className="p-8 space-y-8 max-w-[1600px] mx-auto w-full">
                {/* KPI Ribbon */}
                <section className="grid grid-cols-5 gap-6">
                  {KPI_CARDS.map((kpi, idx) => (
                    <motion.div 
                      key={kpi.label}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="dashboard-card p-5 group flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{kpi.label}</span>
                        {kpi.type === 'positive' ? <ArrowUpRight size={14} className="text-emerald-500" /> : kpi.type === 'negative' ? <ArrowDownRight size={14} className="text-rose-500" /> : <TrendingUp size={14} className="text-slate-300" />}
                      </div>
                      <div className="flex items-end justify-between">
                        <h3 className="text-2xl font-display font-bold text-slate-900 group-hover:text-oc-blue transition-colors">{kpi.value}</h3>
                        {kpi.change !== '0' && (
                          <span className={cn(
                            "text-[10px] font-bold px-2 py-0.5 rounded-full",
                            kpi.type === 'positive' ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
                          )}>
                            {kpi.change}
                          </span>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </section>

                {/* Hero View: Split bubble and side context */}
                <section className="grid grid-cols-12 gap-8 items-start">
                  <div className="col-span-8 dashboard-card p-8 flex flex-col shadow-xl border-slate-200/60 min-h-[500px]">
                    <div className="flex items-center justify-between mb-10">
                      <div className="space-y-1">
                        <h3 className="text-xl font-display font-bold text-slate-900 flex items-center gap-3">
                          Strategic Fingerprint
                          <HelpCircle size={14} className="text-slate-300 cursor-help" />
                        </h3>
                        <p className="text-sm text-slate-500 font-medium">Positioning portfolio readiness by supply & demand power</p>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="flex items-center gap-4 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
                          {['Strategic', 'Leverage', 'Bottleneck', 'Routine'].map(q => (
                            <div key={q} className="flex items-center gap-2">
                              <div className={cn("w-2.5 h-2.5 rounded-full", 
                                q === 'Strategic' ? "bg-oc-blue" : 
                                q === 'Leverage' ? "bg-emerald-500" : 
                                q === 'Bottleneck' ? "bg-oc-orange" : "bg-slate-400"
                              )} />
                              <span className="text-[10px] font-bold text-slate-500 uppercase">{q}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex-1 min-h-[380px] -mx-4">
                      <StrategicFingerprint onCategoryClick={handleCategoryClick} />
                    </div>
                  </div>

                  <div className="col-span-4 space-y-8">
                    <div className="dashboard-card p-6 bg-slate-900 text-white relative overflow-hidden ring-1 ring-white/10 group cursor-pointer" onClick={() => setShowOpportunity(!showOpportunity)}>
                      <div className="absolute top-0 right-0 w-32 h-32 bg-oc-orange/10 rounded-full blur-3xl -mr-10 -mt-10" />
                      <div className="relative z-10">
                        <div className="w-10 h-10 bg-oc-orange/20 rounded-lg flex items-center justify-center mb-4 border border-oc-orange/30">
                          <Zap size={20} className="text-oc-orange" />
                        </div>
                        <h4 className="text-lg font-display font-bold mb-1">Key Opportunity</h4>
                        <p className="text-sm text-slate-400 leading-relaxed group-hover:text-white transition-colors uppercase tracking-tight font-medium text-[11px] mb-4">
                          Cluster detect in "Civil Work Aggregates"
                        </p>
                        <p className="text-xs text-slate-500 leading-relaxed mb-4">
                          Standardizing specs across Cairo projects could unlock <span className="text-white font-bold">$1.2M</span> in annual leverage.
                        </p>
                        <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase text-oc-orange tracking-widest border border-oc-orange/30 px-2 py-1 rounded">
                          Reveal Playbook <ChevronRight size={12} />
                        </div>
                      </div>
                    </div>

                    <div className="dashboard-card p-6 border-slate-100">
                      <h3 className="text-base font-display font-bold mb-6 flex items-center justify-between">
                        Exposure Pulse
                        <TrendingUp size={16} className="text-oc-blue" />
                      </h3>
                      <div className="space-y-6">
                        {SUPPLIERS.map(s => (
                          <div key={s.id} className="group">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">{s.name}</span>
                              <span className="text-xs font-mono font-bold text-oc-blue">{formatCompactNumber(s.spend)}</span>
                            </div>
                            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: '45%' }}
                                transition={{ duration: 1, ease: "easeOut" }}
                                className="h-full bg-oc-blue rounded-full" 
                              />
                            </div>
                            <div className="flex items-center justify-between mt-2">
                              <span className="text-[10px] text-slate-400 font-medium">Critical Dependencies</span>
                              <span className="text-[10px] font-bold text-emerald-600 px-1.5 py-0.5 bg-emerald-50 rounded italic">Low Risk</span>
                            </div>
                          </div>
                        ))}
                      </div>
                      <button className="w-full mt-8 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-oc-blue hover:bg-slate-50 rounded-xl border border-dashed border-slate-200 transition-all">
                        Drill Supplier Matrix
                      </button>
                    </div>
                  </div>
                </section>

                {/* Main Action Surface */}
                <section className="dashboard-card border-slate-200/60 shadow-lg">
                  <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
                    <div>
                      <h3 className="text-xl font-display font-bold text-slate-900">Category Action Surface</h3>
                      <p className="text-xs text-slate-500 font-medium mt-1 uppercase tracking-wider">Tactical execution board by taxonomy bucket</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                        <AlertTriangle size={12} className="text-oc-orange" />
                        8 Flags Pending
                      </div>
                      <button className="p-2 transition-colors hover:bg-slate-200 rounded-lg border border-transparent hover:border-slate-300">
                        <LayoutGrid size={18} className="text-slate-600" />
                      </button>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-white text-slate-400 text-[10px] uppercase tracking-widest font-bold">
                          <th className="px-8 py-5 border-b border-slate-100">Civil Category</th>
                          <th className="px-8 py-5 border-b border-slate-100">Strategic Position</th>
                          <th className="px-8 py-5 border-b border-slate-100">Annual Spend</th>
                          <th className="px-8 py-5 border-b border-slate-100">Supplier Mix</th>
                          <th className="px-8 py-5 border-b border-slate-100">Recommended Play</th>
                          <th className="px-8 py-5 border-b border-slate-100">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {CATEGORIES.map(cat => (
                          <tr key={cat.id} className="hover:bg-oc-blue/[0.02] cursor-pointer group transition-all" onClick={() => handleCategoryClick(cat.id)}>
                            <td className="px-8 py-5">
                              <div className="flex flex-col">
                                <span className="text-sm font-bold text-slate-900 group-hover:text-oc-blue transition-colors">{cat.name}</span>
                                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mt-0.5">{cat.division}</span>
                              </div>
                            </td>
                            <td className="px-8 py-5 text-sm">
                              <span className={cn(
                                "text-[10px] font-bold px-3 py-1 rounded-lg border flex items-center gap-2 w-max",
                                cat.quadrant === 'Strategic' ? "bg-oc-blue/5 text-oc-blue border-oc-blue/20" :
                                cat.quadrant === 'Leverage' ? "bg-emerald-50 text-emerald-600 border-emerald-200" :
                                cat.quadrant === 'Bottleneck' ? "bg-oc-orange/5 text-oc-orange border-oc-orange/20" :
                                "bg-slate-50 text-slate-500 border-slate-200"
                              )}>
                                <div className={cn("w-1.5 h-1.5 rounded-full", 
                                  cat.quadrant === 'Strategic' ? "bg-oc-blue" : 
                                  cat.quadrant === 'Leverage' ? "bg-emerald-500" : 
                                  cat.quadrant === 'Bottleneck' ? "bg-oc-orange" : "bg-slate-400"
                                )} />
                                {cat.quadrant}
                              </span>
                            </td>
                            <td className="px-8 py-5 text-sm font-mono font-bold text-slate-700">{formatCurrency(cat.spend)}</td>
                            <td className="px-8 py-5">
                              <div className="flex -space-x-2">
                                {[...Array(Math.min(3, cat.supplierCount))].map((_, i) => (
                                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-400 ring-1 ring-slate-200">
                                    {String.fromCharCode(65 + i)}
                                  </div>
                                ))}
                                {cat.supplierCount > 3 && (
                                  <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500 ring-1 ring-slate-200">
                                    +{cat.supplierCount - 3}
                                  </div>
                                )}
                              </div>
                            </td>
                            <td className="px-8 py-5">
                              <div className="flex flex-col gap-1">
                                <span className="text-[11px] font-bold text-slate-700 leading-tight">{cat.recommendedPlay}</span>
                                <div className={cn("inline-flex items-center gap-1.5 text-[9px] font-bold uppercase", 
                                  cat.status === 'Critical' ? "text-rose-500" : "text-emerald-500"
                                )}>
                                  {cat.status} Pulse
                                </div>
                              </div>
                            </td>
                            <td className="px-8 py-5">
                              <button className="p-2 border border-slate-200 rounded-lg hover:bg-white hover:shadow-md transition-all group-hover:border-oc-blue">
                                <ChevronRight size={18} className="text-slate-400 group-hover:text-oc-blue" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* Secondary Panels: Opportunity & Risk Grid */}
                <div className="grid grid-cols-2 gap-8">
                  <ExpandablePanel 
                    title="Strategic Opportunities" 
                    icon={<Zap className="text-emerald-500" />}
                    isOpen={showOpportunity}
                    toggle={() => setShowOpportunity(!showOpportunity)}
                  >
                    <div className="space-y-4 pt-4">
                      <OpportunityCard label="Volume Bundling" desc="Cairo & Giza Ready-Mix Concrete" impact="High" />
                      <OpportunityCard label="New Regional Supplier" desc="Qualified alternative for Iron Works" impact="Medium" />
                      <OpportunityCard label="Procurement Playbook" desc="Leverage negotiation for Rebar Q4" impact="Significant" />
                    </div>
                  </ExpandablePanel>

                  <ExpandablePanel 
                    title="Systemic Risks" 
                    icon={<AlertTriangle className="text-oc-orange" />}
                    isOpen={showRisk}
                    toggle={() => setShowRisk(!showRisk)}
                  >
                    <div className="space-y-4 pt-4">
                      <RiskCard label="Supply Constraint" desc="Strategic shortage in Waterproofing Chemicals" gravity="Critical" />
                      <RiskCard label="Cost Inflation" desc="Global market uptick in Sheet Metals" gravity="Elevated" />
                      <RiskCard label="Single Source" desc="Dependence on 'Global Glass' for North projects" gravity="Warning" />
                    </div>
                  </ExpandablePanel>
                </div>

                {/* Footer Strip */}
                <footer className="pt-8 border-t border-slate-200 flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-slate-400 pb-12">
                   <div className="flex items-center gap-8">
                     <span className="flex items-center gap-2">
                       <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                       98.4% Data Coverage
                     </span>
                     <span className="flex items-center gap-2">
                       <ShieldCheck size={12} />
                       ISO 27001 Verified Interface
                     </span>
                   </div>
                   <div>
                     Last refresh: Mar 15, 2024 - 08:34 GMT+2
                   </div>
                </footer>
              </div>
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-bold transition-all transition-duration-300 relative group",
        active ? "bg-white/10 text-white shadow-lg ring-1 ring-white/10" : "text-white/40 hover:text-white/80 hover:bg-white/5"
      )}
    >
      {active && <motion.div layoutId="nav-active" className="absolute left-0 w-1 h-6 bg-oc-orange rounded-r-full" />}
      {icon}
      {label}
    </button>
  );
}

function FilterButton({ label }: { label: string }) {
  return (
    <button className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-[11px] font-bold text-slate-600 hover:border-oc-blue hover:text-oc-blue transition-all shadow-sm">
      {label}
      <ChevronRight size={12} className="text-slate-300" />
    </button>
  );
}

function ExpandablePanel({ title, icon, isOpen, toggle, children }: { title: string, icon: React.ReactNode, isOpen: boolean, toggle: () => void, children: React.ReactNode }) {
  return (
    <div className="dashboard-card flex flex-col">
      <button onClick={toggle} className="p-6 flex items-center justify-between w-full hover:bg-slate-50 transition-colors">
        <div className="flex items-center gap-3">
          {icon}
          <h3 className="text-lg font-display font-bold text-slate-900 leading-none">{title}</h3>
        </div>
        <ChevronRight size={20} className={cn("text-slate-300 transition-transform duration-300", isOpen && "rotate-90")} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-6 pb-6 overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function OpportunityCard({ label, desc, impact }: { label: string, desc: string, impact: string }) {
  return (
    <div className="p-4 bg-emerald-50/50 rounded-xl border border-emerald-100 flex items-center justify-between group hover:border-emerald-300 transition-colors cursor-pointer">
       <div>
         <h5 className="text-xs font-bold text-emerald-900 mb-0.5">{label}</h5>
         <p className="text-[10px] text-emerald-700 opacity-60 uppercase font-medium">{desc}</p>
       </div>
       <span className="text-[9px] font-bold bg-emerald-500 text-white px-2 py-0.5 rounded-full uppercase tracking-tighter ring-1 ring-emerald-600 shadow-sm">Impact: {impact}</span>
    </div>
  );
}

function RiskCard({ label, desc, gravity }: { label: string, desc: string, gravity: string }) {
  return (
    <div className="p-4 bg-rose-50/50 rounded-xl border border-rose-100 flex items-center justify-between group hover:border-rose-300 transition-colors cursor-pointer text-left">
       <div className="flex-1 pr-4">
         <h5 className="text-xs font-bold text-rose-900 mb-0.5">{label}</h5>
         <p className="text-[10px] text-rose-700 opacity-60 uppercase font-medium line-clamp-1">{desc}</p>
       </div>
       <span className={cn(
         "text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter ring-1 shadow-sm",
         gravity === 'Critical' ? "bg-rose-500 text-white ring-rose-600" : "bg-oc-orange text-white ring-oc-orange-dark"
       )}>
         {gravity}
       </span>
    </div>
  );
}
