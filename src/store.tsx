import React, { createContext, useContext, useState, useEffect } from 'react';
import { Agent, Mission, ActiveMission, MissionResult, AgentRole, Skill } from './types';
import { initialAgents, initialMissions } from './data';

interface AppState {
  view: 'landing' | 'dashboard';
  setView: (view: 'landing' | 'dashboard') => void;
  
  agents: Agent[];
  missions: Mission[];
  activeMissions: ActiveMission[];
  results: MissionResult[];
  
  stats: {
    activeMissions: number;
    completedToday: number;
    agentXpEarned: number;
    resultsReady: number;
  };
  
  startMission: (missionId: string, agentId: string) => void;
  claimResult: (resultId: string) => void;
  unlockSkill: (agentId: string, skillId: string) => void;
}

const StoreContext = createContext<AppState | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');
  const [agents, setAgents] = useState<Agent[]>(initialAgents);
  const [missions] = useState<Mission[]>(initialMissions);
  const [activeMissions, setActiveMissions] = useState<ActiveMission[]>([]);
  const [results, setResults] = useState<MissionResult[]>([]);
  
  const [completedToday, setCompletedToday] = useState(0);
  const [agentXpEarned, setAgentXpEarned] = useState(0);
  const [credits, setCredits] = useState(150);

  // Simulation loop
  useEffect(() => {
    if (activeMissions.length === 0) return;

    const interval = setInterval(() => {
      setActiveMissions(prev => {
        const now = Date.now();
        const nextActive: ActiveMission[] = [];
        
        prev.forEach(am => {
          const mission = missions.find(m => m.id === am.missionId);
          if (!mission) return;
          
          const elapsedSec = (now - am.startTime) / 1000;
          let progress = Math.min(100, Math.floor((elapsedSec / mission.estimatedTimeSec) * 100));
          
          let statusText = 'Working...';
          if (progress < 30) statusText = 'Analyzing request...';
          else if (progress < 60) statusText = 'Processing data...';
          else if (progress < 90) statusText = 'Polishing output...';
          else statusText = 'Finalizing...';

          if (progress >= 100) {
            // Complete mission
            completeMission(am, mission);
          } else {
            nextActive.push({ ...am, progress, statusText });
          }
        });
        
        return nextActive;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [activeMissions, missions]);

  const completeMission = (am: ActiveMission, mission: Mission) => {
    setResults(prev => [
      ...prev,
      {
        id: `res-${Date.now()}`,
        missionId: am.missionId,
        agentId: am.agentId,
        title: mission.title,
        type: 'Report',
        qualityScore: 95 + Math.floor(Math.random() * 5),
        xpGained: mission.rewardXp,
        creditsGained: mission.rewardCredits,
        content: `Deliverable generated for: ${mission.title}\n\nTask has been fully processed by the agent. Status is complete. Ready for final review.`,
      }
    ]);
    
    // Free the agent
    setAgents(prev => prev.map(a => 
      a.id === am.agentId ? { ...a, status: 'Idle' } : a
    ));
  };

  const startMission = (missionId: string, agentId: string) => {
    const mission = missions.find(m => m.id === missionId);
    if (!mission) return;
    
    setActiveMissions(prev => [
      ...prev,
      {
        id: `am-${Date.now()}`,
        missionId,
        agentId,
        progress: 0,
        statusText: 'Starting...',
        startTime: Date.now(),
      }
    ]);
    
    setAgents(prev => prev.map(a =>
      a.id === agentId ? { ...a, status: 'Working' } : a
    ));
  };

  const claimResult = (resultId: string) => {
    const res = results.find(r => r.id === resultId);
    if (!res) return;

    // Grant XP to agent
    setAgents(prev => prev.map(a => {
      if (a.id === res.agentId) {
        let newXp = a.xp + res.xpGained;
        let newLevel = a.level;
        let newMaxXp = a.maxXp;
        while (newXp >= newMaxXp) {
          newXp -= newMaxXp;
          newLevel++;
          newMaxXp += 200;
        }
        return { ...a, xp: newXp, level: newLevel, maxXp: newMaxXp };
      }
      return a;
    }));

    setCompletedToday(prev => prev + 1);
    setAgentXpEarned(prev => prev + res.xpGained);
    setCredits(prev => prev + res.creditsGained);
    setResults(prev => prev.filter(r => r.id !== resultId));
  };

  const unlockSkill = (agentId: string, skillId: string) => {
    setAgents(prev => prev.map(a => {
      if (a.id === agentId) {
        const skill = a.skills.find(s => s.id === skillId);
        if (skill && a.xp >= skill.requiredXp) {
          // In a real app we might consume XP, but here let's just say total XP needs to be >= requiredXp
          return {
            ...a,
            skills: a.skills.map(s => s.id === skillId ? { ...s, unlocked: true } : s)
          };
        }
      }
      return a;
    }));
  };

  const stats = {
    activeMissions: activeMissions.length,
    completedToday,
    agentXpEarned,
    resultsReady: results.length,
    credits,
  };

  return (
    <StoreContext.Provider value={{
      view, setView,
      agents, missions, activeMissions, results, stats,
      startMission, claimResult, unlockSkill
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
}
