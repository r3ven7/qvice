import { motion } from 'motion/react';
import { useStore } from '../store';
import { Search, PenTool, Calendar, ShieldAlert } from 'lucide-react';
import { Agent } from '../types';

const IconMap: Record<string, any> = {
  Search,
  PenTool,
  Calendar,
};

export function AgentSelection() {
  const { agents } = useStore();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="max-w-6xl mx-auto"
    >
      <div className="mb-8">
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 mt-2">Active Squad</h2>
        <p className="text-slate-400 text-sm">These are your specialized workers. Assign them missions to gain XP.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {agents.map((agent, idx) => (
          <AgentCard key={agent.id} agent={agent} delay={idx * 0.1} />
        ))}
      </div>
    </motion.div>
  );
}

function AgentCard({ agent, delay }: { agent: Agent; delay: number; key?: any }) {
  const Icon = IconMap[agent.avatarIcon] || ShieldAlert;
  const progressPercent = (agent.xp / agent.maxXp) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay }}
      className={`bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-4 hover:border-white/20 transition-colors group relative flex flex-col ${agent.status !== 'Working' ? 'opacity-80' : ''}`}
    >
      {/* Background Glow */}
      {agent.status === 'Working' && (
        <div className="absolute inset-0 bg-white/5 animate-pulse rounded-2xl" />
      )}

      {/* Header */}
      <div className="flex items-center gap-3 mb-4 relative z-10">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${agent.avatarColor}`}>
          <div className="w-6 h-6 rounded-full bg-current shadow-[0_0_10px_currentColor] opacity-90 flex items-center justify-center text-white/50" />
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <h3 className="font-bold text-white text-base">{agent.name}</h3>
            <span className={`text-[10px] px-1.5 py-0.5 rounded border ${agent.avatarColor}`}>
              LVL {agent.level}
            </span>
          </div>
          <p className="text-[11px] text-slate-400">{agent.role}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="mb-4 relative z-10">
        {agent.status === 'Working' ? (
          <div className="space-y-1.5">
            <div className="flex justify-between text-[10px] text-slate-500 uppercase font-bold">
              <span>Training Progress</span>
              <span>{Math.round(progressPercent)}%</span>
            </div>
            <div className="w-full h-1.5 bg-black/40 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className={`h-full rounded-full bg-current shadow-[0_0_8px_currentColor] ${agent.avatarColor}`} 
              />
            </div>
            <p className="text-[10px] italic text-cyan-400/80 animate-pulse mt-2 truncate">Working on mission...</p>
          </div>
        ) : (
          <div>
            <div className="flex justify-between text-[10px] text-slate-500 uppercase font-bold mb-1.5">
              <span>Training Progress</span>
              <span>{Math.round(progressPercent)}%</span>
            </div>
            <div className="w-full h-1.5 bg-black/40 rounded-full overflow-hidden mb-2">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className={`h-full rounded-full bg-slate-500`} 
              />
            </div>
            <span className="text-[10px] px-2 py-1 rounded-full bg-slate-800 text-slate-400 uppercase font-bold inline-block">Idle in Lounge</span>
          </div>
        )}
      </div>

      {/* Skills Preview */}
      <div className="mt-auto relative z-10 flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
        {agent.skills.filter(s => s.unlocked).map(skill => (
          <span key={skill.id} className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-black/40 border border-white/10 text-slate-400">
            {skill.name}
          </span>
        ))}
        {agent.skills.filter(s => !s.unlocked).length > 0 && (
          <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-transparent border border-dashed border-white/10 text-slate-600">
            +{agent.skills.filter(s => !s.unlocked).length} Locked
          </span>
        )}
      </div>
    </motion.div>
  );
}
