import { AgentRole, AgentState, EmotionalTone, NarrativeMoment, ProvenanceItem, SystemSyncStatus, CreationSource } from '../types';

// Mock data generators
const ACTIONS = [
  "Resolving leitmotif tension",
  "Adjusting lighting gradient",
  "Recalling Act 1 conflict",
  "Processing audience vote",
  "Synthesizing vocal timbre",
  "Evaluating ethical constraint"
];

const LTM_SAMPLES = [
  "Ring Cycle: Das Rheingold Scene 2",
  "Wagnerian Harmonic Structure",
  "Character Arc: Fearlessness",
  "Motif: Magic Fire"
];

const STM_SAMPLES = [
  "Audience trend: Escalation",
  "Previous node: Discordant",
  "Visual feedback: High Contrast",
  "Latency spike compensation"
];

export const generateMockAgents = (dominantRole: AgentRole): AgentState[] => {
  return [
    {
      id: 'a1',
      role: AgentRole.ACTOR_SIEGFRIED,
      currentAction: ACTIONS[Math.floor(Math.random() * ACTIONS.length)],
      memory: {
        longTerm: [LTM_SAMPLES[2], LTM_SAMPLES[3]],
        shortTerm: [STM_SAMPLES[0]],
        activationLevel: dominantRole === AgentRole.ACTOR_SIEGFRIED ? 95 : 45
      },
      isDominant: dominantRole === AgentRole.ACTOR_SIEGFRIED
    },
    {
      id: 'a2',
      role: AgentRole.COMPOSER,
      currentAction: ACTIONS[0],
      memory: {
        longTerm: [LTM_SAMPLES[1]],
        shortTerm: [STM_SAMPLES[1]],
        activationLevel: 80
      },
      isDominant: dominantRole === AgentRole.COMPOSER
    },
    {
      id: 'a3',
      role: AgentRole.VISUALIST,
      currentAction: ACTIONS[1],
      memory: {
        longTerm: [LTM_SAMPLES[0]],
        shortTerm: [STM_SAMPLES[2]],
        activationLevel: 60
      },
      isDominant: dominantRole === AgentRole.VISUALIST
    }
  ];
};

export const generateSyncStatus = (): SystemSyncStatus => {
  return {
    musicLatency: 12 + Math.random() * 5,
    visualLatency: 15 + Math.random() * 8,
    dramaLatency: 10 + Math.random() * 3,
    overallSync: Math.random() > 0.1 // 90% chance of sync
  };
};

export const generateNewProvenance = (): ProvenanceItem => {
  const sources = [CreationSource.MAS_GENERATED, CreationSource.MAS_GENERATED, CreationSource.CO_CREATED, CreationSource.HUMAN_PRESET];
  const elements = ["Orchestral Swell", "Dialogue Generation", "Set Color Shift", "Character Movement"];
  
  return {
    id: Math.random().toString(36).substr(2, 9),
    timestamp: new Date().toLocaleTimeString([], { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" }),
    element: elements[Math.floor(Math.random() * elements.length)],
    source: sources[Math.floor(Math.random() * sources.length)],
    description: "Derived from real-time emotional vectors."
  };
};