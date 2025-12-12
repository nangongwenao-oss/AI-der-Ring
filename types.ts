export enum AgentRole {
  COMPOSER = 'Composer',
  DIRECTOR = 'Director',
  VISUALIST = 'Visualist',
  ACTOR_SIEGFRIED = 'Siegfried',
  ACTOR_BRUNNHILDE = 'Brünnhilde',
}

export enum EmotionalTone {
  CONFLICT = 'Conflict',
  HARMONY = 'Harmony',
  DESPAIR = 'Despair',
  TRIUMPH = 'Triumph',
  NEUTRAL = 'Neutral',
}

export enum CreationSource {
  MAS_GENERATED = 'MAS Generated',
  HUMAN_PRESET = 'Human Preset',
  CO_CREATED = 'Co-Created',
}

export interface MemoryState {
  longTerm: string[]; // Wagner's original text/leitmotifs
  shortTerm: string[]; // Recent audience feedback/interaction
  activationLevel: number; // 0-100
}

export interface AgentState {
  id: string;
  role: AgentRole;
  currentAction: string;
  memory: MemoryState;
  isDominant: boolean; // Is this agent currently driving the narrative?
}

export interface NarrativeMoment {
  timestamp: number;
  emotionalValue: number; // -100 (Negative) to 100 (Positive)
  dominantAgent: AgentRole;
}

export interface ProvenanceItem {
  id: string;
  timestamp: string;
  element: string; // e.g., "Leitmotif Variation A", "Lighting Shift"
  source: CreationSource;
  description: string;
}

export interface SystemSyncStatus {
  musicLatency: number; // ms
  visualLatency: number; // ms
  dramaLatency: number; // ms
  overallSync: boolean;
}