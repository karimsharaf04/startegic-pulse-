import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LogIn, ShieldCheck, Mail, Lock, Building2 } from 'lucide-react';
import { cn } from '../lib/utils';

interface LoginProps {
  onLogin: () => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      onLogin();
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden font-sans bg-oc-blue">
      {/* Background Image / Pattern overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-40 mix-blend-overlay"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      {/* Decorative Gradient Overlays */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-oc-blue to-transparent opacity-60" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-oc-orange/30 rounded-full blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 w-full max-w-lg px-6"
      >
        <div className="bg-white rounded-[2rem] shadow-2xl p-10 space-y-10 border border-white/20">
          <div className="text-center space-y-4">
            <motion.img 
              initial={{ y: -10 }}
              animate={{ y: 0 }}
              src="https://orascom.com/wp-content/themes/orascom/assets/images/logo.png" 
              alt="Orascom Construction" 
              className="h-12 w-auto mx-auto"
            />
            <div className="space-y-1">
              <h1 className="text-2xl font-display font-bold text-slate-900 tracking-tight">Civil Procurement Strategy</h1>
              <p className="text-slate-400 text-sm font-medium uppercase tracking-widest">Global Executive Cockpit</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-oc-blue transition-colors">
                  <Mail size={20} />
                </div>
                <input
                  type="email"
                  placeholder="Corporate Email"
                  className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-oc-blue/20 focus:border-oc-blue transition-all font-medium text-slate-700"
                  required
                />
              </div>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-oc-blue transition-colors">
                  <Lock size={20} />
                </div>
                <input
                  type="password"
                  placeholder="Security Access Key"
                  className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-oc-blue/20 focus:border-oc-blue transition-all font-medium text-slate-700"
                  required
                />
              </div>
            </div>

            <button
              disabled={loading}
              className="w-full py-4 bg-oc-blue hover:bg-oc-blue-dark text-white font-bold rounded-xl shadow-lg shadow-oc-blue/30 flex items-center justify-center gap-3 transition-all active:scale-[0.98] disabled:opacity-70"
            >
              {loading ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Building2 size={20} />
                  Employee Authentication
                </>
              )}
            </button>
            
            <button
              type="button"
              className="w-full py-4 bg-white border-2 border-oc-orange text-oc-orange font-bold rounded-xl hover:bg-oc-orange hover:text-white transition-all active:scale-[0.98] uppercase tracking-widest text-xs"
            >
              External Partner Login
            </button>
          </form>

          <footer className="pt-8 border-t border-slate-100 flex flex-col items-center gap-4">
             <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
               <ShieldCheck size={14} className="text-emerald-500" />
               Enterprise Data Protection Enabled
             </div>
             <p className="text-[9px] text-slate-300 text-center leading-relaxed font-medium uppercase tracking-tighter">
               developed by oc business excellence division<br />
               &copy; 2024 orascom construction. all rights reserved.
             </p>
          </footer>
        </div>
      </motion.div>
    </div>
  );
}
