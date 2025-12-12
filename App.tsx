import React, { useState, useEffect, useRef } from 'react';
import { LayoutDashboard, BrainCircuit, ShieldAlert, Users, Menu, X } from 'lucide-react';
import SyncIndicator from './components/SyncIndicator';
import NarrativeView from './components/NarrativeView';
import AgentDeepDive from './components/AgentDeepDive';
import ProvenanceView from './components/ProvenanceView';
import DigitalSalon from './components/DigitalSalon';
import { generateMockAgents, generateSyncStatus, generateNewProvenance } from './services/masSimulation';
import { AgentState, NarrativeMoment, SystemSyncStatus, ProvenanceItem, AgentRole } from './types';

// App Views Enum
enum ViewState {
  NARRATIVE = 'narrative',
  AGENTS = 'agents',
  PROVENANCE = 'provenance',
  SALON = 'salon',
}

const App: React.FC = () => {
  // --- State Management ---
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.NARRATIVE);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Real-time Data States
  const [agents, setAgents] = useState<AgentState[]>([]);
  const [history, setHistory] = useState<NarrativeMoment[]>([]);
  const [provenanceLog, setProvenanceLog] = useState<ProvenanceItem[]>([]);
  const [syncStatus, setSyncStatus] = useState<SystemSyncStatus>({ musicLatency: 0, visualLatency: 0, dramaLatency: 0, overallSync: true });

  // Refs for loop management
  const tickRef = useRef<number>(0);

  // --- Simulation Logic (YuLan-WanXiang Connection) ---
  useEffect(() => {
    // Initial Setup
    setAgents(generateMockAgents(AgentRole.COMPOSER));
    
    // Seed history
    const initialHistory: NarrativeMoment[] = Array.from({ length: 20 }).map((_, i) => ({
      timestamp: i,
      emotionalValue: Math.sin(i * 0.5) * 50,
      dominantAgent: AgentRole.COMPOSER
    }));
    setHistory(initialHistory);
    tickRef.current = 20;

    // Simulation Interval
    const interval = setInterval(() => {
      tickRef.current += 1;
      const t = tickRef.current;
      
      // 1. Update Sync Status
      setSyncStatus(generateSyncStatus());

      // 2. Determine Dominant Agent (random switch every ~10 ticks)
      const roles = [AgentRole.COMPOSER, AgentRole.VISUALIST, AgentRole.ACTOR_SIEGFRIED];
      const dominantRole = roles[Math.floor((t / 10) % roles.length)];

      // 3. Update Agents
      setAgents(generateMockAgents(dominantRole));

      // 4. Update Narrative Stream
      const newMoment: NarrativeMoment = {
        timestamp: t,
        emotionalValue: Math.sin(t * 0.2) * 60 + (Math.random() * 20 - 10), // Sine wave + noise
        dominantAgent: dominantRole
      };
      
      setHistory(prev => {
        const next = [...prev, newMoment];
        if (next.length > 50) next.shift(); // Keep last 50 pts
        return next;
      });

      // 5. Occasionally add provenance item
      if (Math.random() > 0.8) {
        setProvenanceLog(prev => [...prev, generateNewProvenance()]);
      }

    }, 1000); // 1Hz update rate

    return () => clearInterval(interval);
  }, []);

  // --- Handlers ---
  const handleVote = (direction: 'escalate' | 'soothe') => {
    // In a real app, this sends WebSocket message
    console.log(`Vote cast: ${direction}`);
    
    // Optimistic UI update: Influence the graph immediately
    setHistory(prev => {
      const last = prev[prev.length - 1];
      const influence = direction === 'escalate' ? 15 : -15;
      return [...prev, { 
        ...last, 
        timestamp: last.timestamp + 0.1, 
        emotionalValue: Math.max(-100, Math.min(100, last.emotionalValue + influence)) 
      }];
    });
  };

  // --- Navigation Component ---
  const NavButton = ({ view, icon: Icon, label }: { view: ViewState, icon: any, label: string }) => (
    <button
      onClick={() => { setCurrentView(view); setIsMenuOpen(false); }}
      className={`flex items-center space-x-3 w-full p-3 rounded-lg transition-all duration-200 ${
        currentView === view 
          ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' 
          : 'text-slate-400 hover:bg-slate-800'
      }`}
    >
      <Icon className="w-5 h-5" />
      <span className="font-opera tracking-wider">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-slate-950 text-slate-200 overflow-hidden relative">
      
      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="absolute inset-0 z-50 bg-slate-950/95 backdrop-blur-xl p-6 md:hidden">
          <div className="flex justify-end mb-8">
            <button onClick={() => setIsMenuOpen(false)} className="text-slate-400">
              <X className="w-8 h-8" />
            </button>
          </div>
          <div className="space-y-4">
            <NavButton view={ViewState.NARRATIVE} icon={LayoutDashboard} label="Narrative Stream" />
            <NavButton view={ViewState.AGENTS} icon={BrainCircuit} label="Agent Deep Dive" />
            <NavButton view={ViewState.PROVENANCE} icon={ShieldAlert} label="Provenance" />
            <NavButton view={ViewState.SALON} icon={Users} label="Digital Salon" />
          </div>
        </div>
      )}

      {/* Sidebar (Desktop) */}
      <aside className="hidden md:flex flex-col w-64 border-r border-slate-800 bg-slate-900/50 p-4">
        <div className="mb-10 pl-2">
          <h1 className="font-opera text-2xl text-slate-100 tracking-widest border-b border-amber-500/30 pb-2 inline-block">
            DER RING <span className="text-amber-500 text-xs align-top">AI</span>
          </h1>
          <p className="text-[10px] text-slate-500 font-data mt-1">YU-LAN WAN-XIANG SYSTEM</p>
        </div>
        <nav className="space-y-2 flex-grow">
          <NavButton view={ViewState.NARRATIVE} icon={LayoutDashboard} label="Narrative Stream" />
          <NavButton view={ViewState.AGENTS} icon={BrainCircuit} label="Agent Cognition" />
          <NavButton view={ViewState.PROVENANCE} icon={ShieldAlert} label="IP Provenance" />
          <NavButton view={ViewState.SALON} icon={Users} label="Digital Salon" />
        </nav>
        <div className="mt-auto pt-4 border-t border-slate-800">
             <div className="text-[10px] text-slate-600 font-data">
                LATENCY: {syncStatus.overallSync ? 'OPTIMAL' : 'DEGRADED'}
             </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Header */}
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-4 md:px-8 bg-slate-950/80 backdrop-blur-sm z-10">
          <div className="flex items-center md:hidden">
             <button onClick={() => setIsMenuOpen(true)} className="text-slate-300 mr-4">
               <Menu className="w-6 h-6" />
             </button>
             <span className="font-opera text-lg">AI DER RING</span>
          </div>
          
          <div className="hidden md:block text-slate-400 font-sans text-sm">
            {currentView === ViewState.NARRATIVE && "Live Performance Interface"}
            {currentView === ViewState.AGENTS && "Multi-Agent System Inspector"}
            {currentView === ViewState.PROVENANCE && "Blockchain Verification Log"}
            {currentView === ViewState.SALON && "Research Community"}
          </div>

          <SyncIndicator status={syncStatus} />
        </header>

        {/* Viewport */}
        <div className="flex-1 overflow-hidden p-4 md:p-8 relative">
           {/* Background Ambiance */}
           <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-900/40 via-slate-950 to-slate-950"></div>
           
           <div className="relative h-full max-w-6xl mx-auto z-0">
             {currentView === ViewState.NARRATIVE && (
               <NarrativeView history={history} agents={agents} onVote={handleVote} />
             )}
             {currentView === ViewState.AGENTS && (
               <AgentDeepDive agents={agents} />
             )}
             {currentView === ViewState.PROVENANCE && (
               <ProvenanceView log={provenanceLog} />
             )}
             {currentView === ViewState.SALON && (
               <DigitalSalon />
             )}
           </div>
        </div>
      </main>
    </div>
  );
};

export default App;