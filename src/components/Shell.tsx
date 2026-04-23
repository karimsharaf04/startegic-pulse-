import React from 'react';
import { motion } from 'motion/react';
import { LayoutDashboard, Box, Users, Layers, ShieldCheck, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { Category, Supplier } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeView: string;
  onViewChange: (view: any) => void;
}

export default function Shell({ children, activeView, onViewChange }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-oc-bg text-slate-900 font-sans">
      {/* Premium OC Header */}
      <header className="oc-header shadow-sm">
        <div className="max-w-[1600px] mx-auto px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-4">
              <img src="https://orascom.com/wp-content/themes/orascom/assets/images/logo.png" alt="OC" className="h-10 w-auto" />
              <div className="h-8 w-px bg-slate-200" />
              <div>
                <h1 className="text-lg font-display font-bold text-oc-blue tracking-tight leading-none">Procurement Strategy</h1>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Civil Cockpit • Global</p>
              </div>
            </div>
            
            <div className="hidden lg:flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">Market Live: 2024 Strategy Scope</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex -space-x-2 mr-4">
              {[1, 2].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-500">
                  {i === 1 ? 'KS' : 'MA'}
                </div>
              ))}
            </div>
            <button className="oc-pill oc-pill-orange">Quarterly Action</button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 pb-32">
        <div className="max-w-[1600px] mx-auto">
          {children}
        </div>
      </main>

      {/* Signature Floating Jump Bar (from OC Market Pulse) */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50">
        <nav className="oc-floating-nav">
          <NavItem 
            id="main" 
            label="Overview" 
            icon={<LayoutDashboard size={14} />} 
            active={activeView === 'main'} 
            onClick={() => onViewChange('main')} 
          />
          <NavItem 
            id="category" 
            label="Categories" 
            icon={<Box size={14} />} 
            active={activeView === 'category'} 
            onClick={() => onViewChange('category')} 
          />
          <NavItem 
            id="supplier" 
            label="Suppliers" 
            icon={<Users size={14} />} 
            active={activeView === 'supplier'} 
            onClick={() => onViewChange('supplier')} 
          />
          <NavItem 
            id="governance" 
            label="Quality" 
            icon={<ShieldCheck size={14} />} 
            active={activeView === 'governance'} 
            onClick={() => onViewChange('governance')} 
          />
        </nav>
      </div>

      {/* Tooltip-style mini-bar for quick info */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em] opacity-60">
        Orascom Construction • Supply Chain Intelligence
      </div>
    </div>
  );
}

function NavItem({ id, label, icon, active, onClick }: { id: string, label: string, icon: React.ReactNode, active: boolean, onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "oc-nav-item flex items-center gap-2 relative",
        active && "active"
      )}
    >
      {icon}
      <span>{label}</span>
      {active && (
        <motion.div 
          layoutId="active-pill" 
          className="absolute inset-x-0 -bottom-1 h-0.5 bg-white/40 rounded-full mx-5"
          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
        />
      )}
    </button>
  );
}
