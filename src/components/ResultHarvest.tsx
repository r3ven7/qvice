import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../store';
import { Gift, Sparkles, CheckCircle2 } from 'lucide-react';
import { MissionResult } from '../types';

export function ResultHarvest() {
  const { results, claimResult, agents } = useStore();
  const [selectedResult, setSelectedResult] = useState<MissionResult | null>(null);

  const handleClaim = (resultId: string) => {
    claimResult(resultId);
    setSelectedResult(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="max-w-6xl mx-auto"
    >
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Gift className="text-emerald-400" /> Post Office
        </h2>
        <p className="text-slate-400">Your AI Agents have completed these tasks. Claim them to earn XP.</p>
      </div>

      {results.length === 0 ? (
        <div className="glass-card p-12 text-center rounded-3xl flex flex-col items-center">
          <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4 text-slate-600">
            <CheckCircle2 size={32} />
          </div>
          <h3 className="text-xl font-bold text-slate-300">No results pending</h3>
          <p className="text-slate-500 mt-2">Assign more missions to keep your team busy.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {results.map((res, idx) => {
              const agent = agents.find(a => a.id === res.agentId);
              return (
                <motion.div
                  key={res.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-black/60 backdrop-blur-xl border border-emerald-500/30 border-dashed rounded-2xl p-5 relative overflow-hidden group cursor-pointer hover:border-emerald-400/50 transition-colors"
                  onClick={() => setSelectedResult(res)}
                >
                  <div className="absolute top-0 right-0 p-4">
                    <span className="flex h-3 w-3 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                    </span>
                  </div>
                  
                  <div className="mb-4">
                    <div className="flex justify-between items-start mb-2">
                      <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">{res.type}</div>
                      <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded font-mono">A+</span>
                    </div>
                    <h3 className="text-[14px] font-bold text-white leading-tight pr-6">{res.title}</h3>
                  </div>
                  
                  <div className="flex justify-between items-end mt-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${agent?.avatarColor || 'bg-cyan-400'}`} />
                      <span className="text-[10px] text-slate-500 font-medium tracking-wide">By {agent?.name}</span>
                    </div>
                    <button className="text-[10px] bg-emerald-500 text-black font-bold px-3 py-1.5 rounded-lg shadow-lg shadow-emerald-500/20 group-hover:bg-emerald-400 transition-colors">
                      CLAIM
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      {/* Modal View details */}
      <AnimatePresence>
        {selectedResult && (
          <ResultModal 
            result={selectedResult} 
            onClose={() => setSelectedResult(null)} 
            onClaim={() => handleClaim(selectedResult.id)} 
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function ResultModal({ result, onClose, onClaim }: { result: MissionResult; onClose: () => void; onClaim: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-900/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div 
        initial={{ y: 20, scale: 0.95 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 20, scale: 0.95 }}
        onClick={e => e.stopPropagation()}
        className="bg-black/80 backdrop-blur-2xl border border-white/10 w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl relative"
      >
        <div className="bg-emerald-900/20 p-6 border-b border-emerald-500/30">
          <div className="flex justify-between items-start">
            <div>
              <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider mb-2.5">Deliverable Ready</div>
              <h2 className="text-lg font-bold text-white">{result.title}</h2>
            </div>
            <div className="flex flex-col gap-2">
              <div className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30 text-xs font-bold px-3 py-1.5 rounded-xl border flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                <Sparkles size={14} /> +{result.xpGained} XP
              </div>
              <div className="bg-amber-500/10 text-amber-400 border-amber-500/30 text-xs font-bold px-3 py-1.5 rounded-xl border flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(251,191,36,0.2)]">
                +${result.creditsGained}
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-6">
          <div className="bg-black/40 rounded-xl p-4 border border-white/5 mb-6 text-sm text-slate-300 font-mono leading-relaxed h-32 overflow-y-auto custom-scrollbar">
            {result.content}
          </div>
          
          <div className="flex gap-3">
            <button 
              onClick={onClaim}
              className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-black py-3 rounded-xl font-bold shadow-lg shadow-emerald-500/20 transition-all active:scale-95 text-xs uppercase tracking-wider"
            >
              Claim & Sync
            </button>
            <button onClick={onClose} className="px-6 bg-white/5 hover:bg-white/10 text-white rounded-xl font-medium transition-colors border border-white/10 text-xs">
              Later
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
