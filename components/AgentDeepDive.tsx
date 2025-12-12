import React from 'react';
import { AgentState, AgentRole } from '../types';
import { Database, GitBranch, Zap } from 'lucide-react';

interface AgentDeepDiveProps {
  agents: AgentState[];
}

const AgentCard: React.FC<{ agent: AgentState }> = ({ agent }) => {
  return (
    <div className={`p-5 rounded-lg border ${agent.isDominant ? 'bg-slate-800/80 border-amber-500/50 shadow-[0_0_15px_rgba(245,158,11,0.1)]' : 'bg-slate-900/50 border-slate-800'} transition-all duration-500`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-opera text-slate-100">{agent.role}</h3>
          <span className="text-xs font-data text-slate-500">ID: {agent.id}</span>
        </div>
        {agent.isDominant && (
          <span className="px-2 py-1 bg-amber-500/10 border border-amber-500/20 rounded text-[10px] text-amber-500 font-bold tracking-wider">
            DRIVING
          </span>
        )}
      </div>

      <div className="space-y-4">
        {/* Activation Level */}
        <div>
           <div className="flex justify-between text-xs mb-1 text-slate-400 font-sans">
              <span>Cognitive Load</span>
              <span>{agent.memory.activationLevel}%</span>
           </div>
           <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-700 ease-out"
                style={{ width: `${agent.memory.activationLevel}%` }}
              />
           </div>
        </div>

        {/* Memory Systems */}
        <div className="grid grid-cols-1 gap-3">
          <div className="bg-slate-950 p-3 rounded border border-slate-800">
             <div className="flex items-center space-x-2 mb-2 text-slate-300">
                <Database className="w-3 h-3" />
                <span className="text-xs font-bold uppercase tracking-wide">Long-Term Memory (Corpus)</span>
             </div>
             <ul className="space-y-1">
                {agent.memory.longTerm.map((mem, idx) => (
                    <li key={idx} className="text-xs text-slate-500 truncate border-l-2 border-slate-800 pl-2">
                        {mem}
                    </li>
                ))}
             </ul>
          </div>

          <div className="bg-slate-950 p-3 rounded border border-slate-800">
             <div className="flex items-center space-x-2 mb-2 text-slate-300">
                <Zap className="w-3 h-3 text-amber-400" />
                <span className="text-xs font-bold uppercase tracking-wide">Short-Term Context</span>
             </div>
             <ul className="space-y-1">
                {agent.memory.shortTerm.map((mem, idx) => (
                    <li key={idx} className="text-xs text-slate-500 truncate border-l-2 border-amber-500/30 pl-2">
                        {mem}
                    </li>
                ))}
             </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

const AgentDeepDive: React.FC<AgentDeepDiveProps> = ({ agents }) => {
  return (
    <div className="h-full overflow-y-auto pb-20">
      <div className="mb-6">
        <h2 className="text-2xl font-opera text-slate-100 mb-2">Agent Cognition</h2>
        <p className="text-sm text-slate-400 font-sans">
            Real-time visualization of the Multi-Agent System's hierarchical memory and decision-making processes.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {agents.map(agent => (
            <AgentCard key={agent.id} agent={agent} />
        ))}
      </div>
    </div>
  );
};

export default AgentDeepDive;