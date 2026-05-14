import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../store';
import { Loader2 } from 'lucide-react';

export function ActiveMissions() {
  const { activeMissions, agents, missions } = useStore();

  return (
    <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-6 h-full flex flex-col pointer-events-auto">
      <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-6">Active Operations</h2>
      
      <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-4">
        <AnimatePresence>
          {activeMissions.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full flex flex-col items-center justify-center text-center text-slate-500"
            >
              <Loader2 size={32} className="mb-4 opacity-20" />
              <p>No active missions.</p>
              <p className="text-sm">Assign some work from the board.</p>
            </motion.div>
          ) : (
            activeMissions.map((am) => (
              <ActiveMissionCard key={am.id} am={am} />
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function ActiveMissionCard({ am }: { am: any; key?: any }) {
  const { agents, missions } = useStore();
  const agent = agents.find(a => a.id === am.agentId);
  const mission = missions.find(m => m.id === am.missionId);

  if (!agent || !mission) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="bg-black/20 border border-white/5 rounded-2xl p-4 relative overflow-hidden group hover:border-white/10 transition-colors"
    >
      <motion.div 
        className="absolute bottom-0 left-0 h-1 bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.4)]"
        initial={{ width: 0 }}
        animate={{ width: `${am.progress}%` }}
        transition={{ ease: "linear" }}
      />
      
      <div className="flex items-center gap-3 mb-1">
        <div className={`w-8 h-8 rounded-xl flex items-center justify-center border border-white/10 text-xs font-bold ${agent.avatarColor}`}>
          <div className={`w-4 h-4 rounded-full bg-current shadow-lg opacity-80`} />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-[11px] font-bold text-white truncate">{mission.title}</h4>
          <p className="text-[10px] text-cyan-400/80 italic truncate flex items-center gap-1 mt-1">
            <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
            {am.statusText}
          </p>
        </div>
        <div className="text-[9px] font-bold text-slate-300 bg-white/5 px-2 py-1 rounded-md border border-white/10">
          {am.progress}%
        </div>
      </div>
    </motion.div>
  );
}
