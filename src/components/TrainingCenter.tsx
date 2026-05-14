import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../store';
import { BrainCircuit, Lock, Unlock } from 'lucide-react';
import { Agent, Skill } from '../types';

export function TrainingCenter() {
  const { agents } = useStore();
  const [selectedAgentId, setSelectedAgentId] = useState<string>(agents[0].id);

  const selectedAgent = agents.find(a => a.id === selectedAgentId);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="max-w-6xl mx-auto h-full flex flex-col"
    >
      <div className="mb-8">
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 mt-2">Training Hub</h2>
        <p className="text-slate-400 text-sm">Unlock new capabilities for your agents as they level up and gain XP.</p>
      </div>

      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {agents.map(agent => (
          <button
            key={agent.id}
            onClick={() => setSelectedAgentId(agent.id)}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all border ${
              selectedAgentId === agent.id
                ? 'bg-white/10 text-white border-white/20'
                : 'bg-white/5 text-slate-500 border-transparent hover:bg-white/10 hover:text-slate-300'
            }`}
          >
            {agent.name} <span className="opacity-50 font-normal">| Lv.{agent.level}</span>
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          {selectedAgent && (
            <motion.div
              key={selectedAgent.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-8"
            >
              {selectedAgent.skills.map((skill, idx) => (
                <SkillCard key={skill.id} skill={skill} agent={selectedAgent} delay={idx * 0.1} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function SkillCard({ skill, agent, delay }: { skill: Skill; agent: Agent; delay: number; key?: any }) {
  const { unlockSkill } = useStore();
  const canUnlock = !skill.unlocked && agent.xp >= skill.requiredXp;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay }}
      className={`bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-5 relative overflow-hidden flex flex-col ${
        !canUnlock && !skill.unlocked ? 'opacity-50' : ''
      }`}
    >
      <div className="flex items-start gap-4 mb-4">
        <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${
          skill.unlocked ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' : 'bg-white/5 text-slate-500 border-white/10'
        }`}>
          {skill.unlocked ? <Unlock size={18} /> : <Lock size={18} />}
        </div>
        <div className="flex-1">
          <h3 className={`text-sm font-bold mb-1 ${skill.unlocked ? 'text-amber-400' : 'text-white'}`}>
            {skill.name}
          </h3>
          <p className="text-[11px] text-slate-400 leading-relaxed">{skill.description}</p>
        </div>
      </div>

      <div className="mt-auto pt-4 flex justify-between items-center">
        <div className="flex-1">
          {skill.unlocked ? (
            <div>
              <div className="text-[10px] font-bold text-amber-500 uppercase tracking-wider mb-1">Learned</div>
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-amber-400 w-full" />
              </div>
            </div>
          ) : (
            <div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                Req. {skill.requiredXp} XP 
                {!canUnlock && <span className="ml-1">({agent.xp}/{skill.requiredXp})</span>}
              </div>
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-cyan-400" style={{ width: `${Math.min(100, (agent.xp / skill.requiredXp) * 100)}%` }} />
              </div>
            </div>
          )}
        </div>
        
        {!skill.unlocked && (
          <button
            onClick={() => unlockSkill(agent.id, skill.id)}
            disabled={!canUnlock}
            className={`ml-4 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all ${
              canUnlock
                ? 'bg-amber-400 text-black hover:bg-amber-300 shadow-[0_0_15px_rgba(251,191,36,0.3)]'
                : 'bg-white/10 text-slate-500 cursor-not-allowed border border-white/10'
            }`}
          >
            Train
          </button>
        )}
      </div>
    </motion.div>
  );
}
