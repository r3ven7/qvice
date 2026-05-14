export type AgentRole = 'Researcher Agent' | 'Writer Agent' | 'Organizer Agent';

export interface Skill {
  id: string;
  name: string;
  description: string;
  requiredXp: number;
  unlocked: boolean;
}

export interface Agent {
  id: string;
  name: string;
  role: AgentRole;
  level: number;
  xp: number;
  maxXp: number;
  status: 'Idle' | 'Working' | 'Training';
  skills: Skill[];
  avatarColor: string;
  avatarIcon: string;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  estimatedTimeSec: number;
  rewardXp: number;
  rewardCredits: number;
  recommendedRole: AgentRole;
}

export interface ActiveMission {
  id: string;
  missionId: string;
  agentId: string;
  progress: number;
  statusText: string;
  startTime: number;
}

export interface MissionResult {
  id: string;
  missionId: string;
  agentId: string;
  title: string;
  type: string;
  qualityScore: number;
  xpGained: number;
  creditsGained: number;
  content: string;
}

export interface DashboardStats {
  activeMissions: number;
  completedToday: number;
  agentXpEarned: number;
  resultsReady: number;
  credits: number;
}
