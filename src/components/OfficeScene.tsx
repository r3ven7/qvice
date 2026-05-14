import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../store';
import { Search, PenTool, Calendar, Package } from 'lucide-react';
import { Agent } from '../types';
import { useEffect, useState } from 'react';

// The isometric office scene component
export function OfficeScene() {
  const { agents, stats } = useStore();
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      // MD breakpoint is 768px, but sidebar is 256px.
      // We shrink the scene on smaller screens to keep it visible
      if (width < 600) setScale(0.6);
      else if (width < 1000) setScale(0.8);
      else setScale(1);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
      <div 
        className="relative w-[800px] h-[800px] transition-transform duration-1000 ease-in-out"
        style={{
          transform: `scale(${scale}) rotateX(60deg) rotateZ(-45deg)`,
          transformStyle: 'preserve-3d',
          perspective: '1200px'
        }}
      >
        {/* Floor Base */}
        <div className="absolute inset-0 bg-slate-900/40 border border-white/5 rounded-3xl backdrop-blur-sm shadow-2xl" />
        
        {/* Floor Grid Pattern */}
        <div 
          className="absolute inset-0 rounded-3xl opacity-20"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        />

        {/* Zones */}
        <OfficeZone 
          id="lounge"
          name="The Lounge" 
          x={50} y={50} width={250} height={200} 
          color="rgba(139, 92, 246, 0.1)" 
          borderColor="rgba(139, 92, 246, 0.3)"
        />
        <OfficeZone 
          id="lab"
          name="Research Pod" 
          x={400} y={50} width={300} height={250} 
          color="rgba(6, 182, 212, 0.1)" 
          borderColor="rgba(34, 211, 238, 0.3)"
          active={agents.some(a => a.status === 'Working')}
        />
        <OfficeZone 
          id="delivery"
          name="Delivery Desk" 
          x={50} y={300} width={250} height={200} 
          color="rgba(16, 185, 129, 0.1)" 
          borderColor="rgba(16, 185, 129, 0.3)"
          active={stats.resultsReady > 0}
        />
        <OfficeZone 
          id="training"
          name="Training Lab" 
          x={400} y={350} width={250} height={200} 
          color="rgba(245, 158, 11, 0.1)" 
          borderColor="rgba(245, 158, 11, 0.3)"
        />

        {/* Delivery Parcels */}
        <AnimatePresence>
          {stats.resultsReady > 0 && Array.from({ length: Math.min(stats.resultsReady, 5) }).map((_, i) => (
             <motion.div
                key={`parcel-${i}`}
                initial={{ opacity: 0, translateZ: 50 }}
                animate={{ opacity: 1, translateZ: 0 }}
                exit={{ opacity: 0, translateZ: 20 }}
                style={{
                  position: 'absolute',
                  left: 100 + (i * 30),
                  top: 380,
                  transform: 'rotateZ(45deg) rotateX(-60deg)',
                  transformOrigin: 'bottom center',
                }}
             >
                <div className="w-10 h-10 bg-emerald-500/20 border border-emerald-400 rounded-lg flex items-center justify-center text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.5)]">
                  <Package size={20} />
                </div>
             </motion.div>
          ))}
        </AnimatePresence>


        {/* Agents */}
        {agents.map((agent, i) => {
          // Determine position based on state
          let posX = 0;
          let posY = 0;

          if (agent.status === 'Idle') {
            posX = 80 + (i * 60);
            posY = 100 + (i * 20);
          } else if (agent.status === 'Working') {
            posX = 450 + (i * 60);
            posY = 100 + (i * 30);
          } else if (agent.status === 'Training') {
            posX = 450 + (i * 40);
            posY = 400 + (i * 20);
          }

          return (
            <AgentCharacter 
              key={agent.id} 
              agent={agent} 
              x={posX} 
              y={posY} 
            />
          );
        })}
      </div>
    </div>
  );
}

function OfficeZone({ name, x, y, width, height, color, borderColor, active }: any) {
  return (
    <div 
      className="absolute flex items-end justify-start p-4 transition-all duration-700 rounded-2xl"
      style={{
        left: x,
        top: y,
        width,
        height,
        backgroundColor: color,
        border: `2px dashed ${borderColor}`,
        boxShadow: active ? `inset 0 0 40px ${color}, 0 0 20px ${color}` : 'none'
      }}
    >
      <div 
        className="text-white/50 font-bold uppercase tracking-widest text-sm"
        style={{ transform: 'rotateZ(45deg) rotateX(-60deg)' }}
      >
        {name}
      </div>
    </div>
  );
}

const IconMap: Record<string, any> = {
  Search,
  PenTool,
  Calendar,
};

function AgentCharacter({ agent, x, y }: { agent: Agent, x: number, y: number, key?: any }) {
  const Icon = IconMap[agent.avatarIcon];
  const isWorking = agent.status === 'Working';

  return (
    <motion.div
      className="absolute"
      initial={false}
      animate={{ left: x, top: y }}
      transition={{ type: 'spring', damping: 15, stiffness: 40 }}
      style={{
        transformStyle: 'preserve-3d',
      }}
    >
      {/* The Character Billboard (stands up, facing camera) */}
      <motion.div
        className="flex flex-col items-center"
        style={{
          transform: 'rotateZ(45deg) rotateX(-60deg)',
          transformOrigin: 'bottom center',
        }}
      >
        {/* Status Bubble */}
        <AnimatePresence>
          {isWorking && (
             <motion.div 
               initial={{ opacity: 0, y: 10, scale: 0.5 }}
               animate={{ opacity: 1, y: 0, scale: 1 }}
               exit={{ opacity: 0, scale: 0.5 }}
               className="mb-2 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 shadow-xl flex items-center gap-2"
             >
               <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
               <span className="text-[10px] font-bold text-white whitespace-nowrap">Working...</span>
             </motion.div>
          )}
        </AnimatePresence>

        {/* Character Body / Avatar */}
        <motion.div 
          className={`w-16 h-16 rounded-2xl flex items-center justify-center border-2 shadow-2xl relative ${agent.avatarColor} bg-slate-900/80 backdrop-blur-md`}
          animate={isWorking ? { y: [-2, 2, -2] } : { y: [-1, 1, -1] }}
          transition={isWorking ? { repeat: Infinity, duration: 1.5 } : { repeat: Infinity, duration: 3, ease: 'easeInOut' }}
        >
           {/* Level Badge */}
           <div className="absolute -top-2 -right-2 bg-black border border-white/20 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow-lg">
             Lv.{agent.level}
           </div>
           
           <Icon size={28} className={isWorking ? 'animate-pulse' : ''} />
           
           {/* Shadows/Glows matching character color */}
           {isWorking && (
             <div className="absolute inset-0 rounded-2xl bg-white/10 animate-ping" />
           )}
        </motion.div>
        
        {/* Shadow on the floor */}
        <div 
          className="w-12 h-4 bg-black/60 rounded-full blur-[2px] mt-2" 
          style={{ transform: 'rotateX(60deg)' }}
        />
        
        {/* Name Plate */}
        <div className="mt-1 bg-black/60 px-2 py-0.5 rounded text-[10px] font-bold text-slate-300">
          {agent.name}
        </div>
      </motion.div>
    </motion.div>
  );
}
