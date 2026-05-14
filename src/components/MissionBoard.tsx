import { motion } from 'motion/react';
import { useStore } from '../store';
import { Clock, Play, Zap } from 'lucide-react';
import { Mission } from '../types';

export function MissionBoard() {
  const { missions, agents, startMission, activeMissions } = useStore();

  const handleStart = (missionId: string, recommendedRole: string) => {
    // Find an idle agent that matches the role, or just any idle agent
    let availableAgent = agents.find(a => a.role === recommendedRole && a.status === 'Idle');
    if (!availableAgent) {
      availableAgent = agents.find(a => a.status === 'Idle');
    }
    
    if (availableAgent) {
      startMission(missionId, availableAgent.id);
    } else {
      alert("All agents are busy! Wait for one to finish.");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="max-w-6xl mx-auto"
    >
      <div className="mb-8">
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 mt-2">Available Missions</h2>
        <p className="text-slate-400 text-sm">Select a mission to automatically dispatch an idle agent.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {missions.map((mission, idx) => {
          const isActive = activeMissions.some(am => am.missionId === mission.id);
          return (
            <MissionCard 
              key={mission.id} 
              mission={mission} 
              delay={idx * 0.05} 
              onStart={() => handleStart(mission.id, mission.recommendedRole)}
              disabled={isActive}
            />
          );
        })}
      </div>
    </motion.div>
  );
}

function MissionCard({ mission, delay, onStart, disabled }: { mission: Mission; delay: number; onStart: () => void; disabled: boolean; key?: any }) {
  const diffColors = {
    'Easy': 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    'Medium': 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    'Hard': 'text-pink-400 bg-pink-500/10 border-pink-500/20',
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      className={`bg-black/60 backdrop-blur-xl border border-white/10 p-5 rounded-2xl flex flex-col justify-between hover:border-cyan-500/50 transition-colors group ${disabled ? 'opacity-50 grayscale pointer-events-none' : ''}`}
    >
      <div className="mb-4">
        <div className="flex items-center justify-between mb-3">
          <div className={`px-2 py-0.5 rounded font-bold uppercase tracking-wider border text-[9px] ${diffColors[mission.difficulty]}`}>
            {mission.difficulty}
          </div>
          <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 bg-black/40 px-2 py-1 rounded border border-white/5">
            <Clock size={10} /> {mission.estimatedTimeSec}s
          </div>
        </div>
        <h3 className="text-sm font-bold text-white mb-2 leading-snug">{mission.title}</h3>
        <p className="text-[11px] text-slate-400 leading-relaxed pr-4">{mission.description}</p>
      </div>

      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-[10px] font-bold text-amber-400">
            <Zap size={12} className="fill-amber-400" />
            {mission.rewardXp} XP
          </div>
          <div className="text-[9px] uppercase tracking-wider text-slate-500 font-bold border-l border-white/10 pl-3">
            Req: <span className="text-cyan-400">{mission.recommendedRole.split(' ')[0]}</span>
          </div>
        </div>
        
        <button
          onClick={onStart}
          disabled={disabled}
          className="bg-cyan-500 text-black text-[10px] font-bold px-4 py-2 rounded-lg shadow-[0_0_15px_rgba(34,211,238,0.3)] hover:bg-cyan-400 transition-colors uppercase tracking-wider"
        >
          {disabled ? 'Running' : 'Start'}
        </button>
      </div>
    </motion.div>
  );
}
