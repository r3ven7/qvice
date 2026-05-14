import { motion } from 'motion/react';
import { ArrowRight, Bot, Cpu, Briefcase, Zap } from 'lucide-react';

interface Props {
  onEnter: () => void;
}

export function LandingPage({ onEnter }: Props) {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-cyan-900/20 blur-[120px] rounded-full pointer-events-none" />

      {/* Navbar */}
      <nav className="relative z-10 w-full p-6 flex justify-between items-center max-w-7xl mx-auto backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-400 to-lavender-500 flex items-center justify-center text-white font-bold shadow-lg shadow-cyan-500/20">
            <Cpu size={18} />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">Idle Office <span className="text-cyan-400">AI</span></span>
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm text-slate-300 font-medium">
          <a href="#" className="hover:text-white transition-colors">Features</a>
          <a href="#" className="hover:text-white transition-colors">Agents</a>
          <a href="#" className="hover:text-white transition-colors">Pricing</a>
        </div>
        <button 
          onClick={onEnter}
          className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium transition-all border border-white/20"
        >
          Sign In
        </button>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 flex-grow flex flex-col justify-center items-center text-center px-4 max-w-5xl mx-auto py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700/50 mb-8 text-sm"
        >
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-slate-300">v1.2 Command Center is live</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 max-w-4xl"
        >
          Your AI team works <br className="hidden md:block" />
          <span className="text-gradient">quietly in the background.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-400 max-w-2xl mb-12"
        >
          Assign missions, let your AI Agents make progress, and come back to claim polished deliverables. An idle-game approach to heavy-lifting productivity.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <button 
            onClick={onEnter}
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-lavender-500 hover:from-cyan-400 hover:to-lavender-400 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] active:scale-95 border border-white/10"
          >
            Enter Command Center <ArrowRight size={20} />
          </button>
          <button className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all border border-white/10 active:scale-95 backdrop-blur-sm">
            Watch Demo
          </button>
        </motion.div>

        {/* Feature Highlights */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24 w-full"
        >
          {[
            { icon: Briefcase, title: 'Assign Missions', desc: 'No complex prompts. Select a pre-built mission or create your own target.' },
            { icon: Bot, title: 'Agents Work Idle', desc: 'Close the tab. Your team of specialized agents works without babysitting.' },
            { icon: Zap, title: 'Claim Results', desc: 'Come back later to harvest ready-to-use artifacts, reports, and drafts.' }
          ].map((feat, i) => (
            <div key={i} className="glass-card p-6 rounded-3xl text-left hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center mb-4 text-cyan-400">
                <feat.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-100 mb-2">{feat.title}</h3>
              <p className="text-slate-400 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </motion.div>
      </main>
      
      <footer className="relative z-10 w-full p-6 text-center text-slate-500 text-sm border-t border-slate-800">
        &copy; 2026 Idle Office AI. Assign missions. Let agents work. Claim results.
      </footer>
    </div>
  );
}
