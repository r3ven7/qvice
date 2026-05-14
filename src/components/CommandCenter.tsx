import { useState } from 'react';
import { useStore } from '../store';
import { motion, AnimatePresence } from 'motion/react';
import { BrainCircuit, Briefcase, ChevronRight, LayoutDashboard, Settings, Trophy, UserCheck } from 'lucide-react';
import { AgentSelection } from './AgentSelection';
import { MissionBoard } from './MissionBoard';
import { ActiveMissions } from './ActiveMissions';
import { ResultHarvest } from './ResultHarvest';
import { TrainingCenter } from './TrainingCenter';
import { OfficeScene } from './OfficeScene';

type Tab = 'dashboard' | 'agents' | 'missions' | 'harvest' | 'training';

export function CommandCenter() {
  const { stats, view, setView } = useStore();
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  const navItems = [
    { id: 'dashboard', label: 'Command Center', icon: LayoutDashboard, badge: 0 },
    { id: 'agents', label: 'My Agents', icon: UserCheck, badge: 0 },
    { id: 'missions', label: 'Mission Board', icon: Briefcase, badge: 0 },
    { id: 'harvest', label: 'Results Ready', icon: Trophy, badge: stats.resultsReady },
    { id: 'training', label: 'Training Center', icon: BrainCircuit, badge: 0 },
  ] as const;

  return (
    <div className="min-h-screen bg-[#0A0514] flex text-slate-200 font-sans relative overflow-hidden">
      {/* Background Glows & Scene */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <OfficeScene />
      </div>
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-900/20 blur-[120px] rounded-full pointer-events-none" />

      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 bg-white/5 flex flex-col hidden md:flex relative z-10 backdrop-blur-md">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8 cursor-pointer" onClick={() => setView('landing')}>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-400 to-lavender-500 flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-cyan-500/20">
              IO
            </div>
            <span className="text-lg font-bold tracking-tight text-white">Idle Office AI</span>
          </div>

          <nav className="space-y-1">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all ${
                  activeTab === item.id 
                    ? 'bg-white/10 text-white font-medium border border-white/5' 
                    : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon size={18} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="bg-pink-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>
        
        <div className="mt-auto p-6">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 relative z-10 transition-colors">
            <div className="text-xs text-slate-400 mb-1 font-bold uppercase tracking-widest px-1">Sync Level</div>
            <div className="flex items-center gap-2 mb-2 mt-2">
              <div className="h-1.5 flex-1 bg-black/40 rounded-full overflow-hidden">
                <div className="h-full bg-cyan-400 w-3/4 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.4)]" />
              </div>
              <span className="text-[10px] font-bold text-cyan-400 border border-cyan-500/30 bg-cyan-500/20 px-1.5 py-0.5 rounded">Lv.8</span>
            </div>
            <div className="text-[10px] text-slate-500 mt-2">Trust is growing. Keep working.</div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative z-10">
        {/* Header */}
        <header className="h-16 border-b border-white/10 bg-white/5 backdrop-blur-md flex items-center justify-between px-8 shrink-0 relative z-10">
          <div>
            <h1 className="text-sm font-medium text-white">Welcome back, Boss</h1>
            <p className="text-[10px] text-emerald-400">● Status: Monitoring</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-4 bg-black/40 px-4 py-2 rounded-full border border-white/5">
              <div className="flex flex-col items-center">
                <span className="text-[9px] uppercase text-slate-400 font-bold">Total XP</span>
                <span className="text-sm font-mono text-lavender-400">{stats.agentXpEarned}</span>
              </div>
              <div className="w-[1px] h-6 bg-white/10" />
              <div className="flex flex-col items-center">
                <span className="text-[9px] uppercase text-slate-400 font-bold">Credits</span>
                <span className="text-sm font-mono text-amber-400">{stats.credits}</span>
              </div>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-b from-slate-700 to-slate-900 border border-white/20 flex items-center justify-center text-slate-400 hover:text-white cursor-pointer transition-colors">
              <Settings size={18} />
            </div>
          </div>
        </header>

        {/* Dynamic Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 pb-24 md:pb-6 custom-scrollbar relative z-10">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && <DashboardOverview key="dashboard" onNavigate={setActiveTab} />}
            {activeTab === 'agents' && <AgentSelection key="agents" />}
            {activeTab === 'missions' && <MissionBoard key="missions" />}
            {activeTab === 'harvest' && <ResultHarvest key="harvest" />}
            {activeTab === 'training' && <TrainingCenter key="training" />}
          </AnimatePresence>
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex items-center justify-center pb-4 px-4 bg-transparent pointer-events-none">
        <div className="bg-white/10 backdrop-blur-2xl border border-white/20 p-2 rounded-2xl flex gap-1 pointer-events-auto shadow-2xl overflow-x-auto max-w-full">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl border transition-all shrink-0 ${
                activeTab === item.id 
                  ? 'bg-white/10 border-white/10 text-white' 
                  : 'bg-transparent border-transparent text-slate-400 hover:bg-white/5'
              }`}
            >
              <item.icon size={16} />
              <span className="text-[10px] font-bold uppercase tracking-widest">{item.label.split(' ')[0]}</span>
              {item.badge !== undefined && item.badge > 0 && (
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full" />
              )}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}

function DashboardOverview({ onNavigate }: { onNavigate: (tab: Tab) => void; key?: any }) {
  const { stats } = useStore();

  const statCards = [
    { label: 'Active Tasks', value: stats.activeMissions, color: 'text-cyan-400' },
    { label: 'Done Today', value: stats.completedToday, color: 'text-lavender-400' },
    { label: 'Total XP', value: stats.agentXpEarned, color: 'text-amber-400' },
    { label: 'Packages', value: stats.resultsReady, color: 'text-emerald-400', highlight: stats.resultsReady > 0 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="max-w-6xl mx-auto pointer-events-none"
    >
      <div className="flex flex-col lg:flex-row justify-between items-start gap-6 pointer-events-none w-full h-full">
         
         {/* Stats Panel (Left) */}
         <div className="w-full lg:max-w-[280px] space-y-4 pointer-events-auto bg-black/40 p-4 border border-white/10 rounded-3xl backdrop-blur-md">
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2 px-1">Corp Status</h2>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
              {statCards.map((stat, i) => (
                <div key={i} className="bg-white/5 border border-white/10 p-3 rounded-2xl relative overflow-hidden group hover:bg-white/10 transition-colors">
                  {stat.highlight && (
                    <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/20 blur-2xl rounded-full" />
                  )}
                  <div className="text-[9px] uppercase font-bold text-slate-500 mb-1 tracking-widest">{stat.label}</div>
                  <div className={`text-lg font-bold font-mono ${stat.color}`}>{stat.value}</div>
                </div>
              ))}
            </div>
         </div>

         {/* Spacer to let the 3D scene show mostly in center (flex-1) */}
         <div className="flex-1 pointer-events-none min-h-[300px]" />

         {/* Active Missions Side Panel (Right) */}
         <div className="w-full lg:max-w-sm pointer-events-auto h-[600px]">
            <ActiveMissions />
         </div>
         
      </div>
    </motion.div>
  );
}
