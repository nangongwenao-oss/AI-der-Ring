import React, { useState } from 'react';
import { ResponsiveContainer, AreaChart, Area, YAxis, Tooltip, XAxis } from 'recharts';
import { Flame, CloudRain, Cpu, User } from 'lucide-react';
import { NarrativeMoment, AgentRole, AgentState } from '../types';

interface NarrativeViewProps {
  history: NarrativeMoment[];
  agents: AgentState[];
  onVote: (direction: 'escalate' | 'soothe') => void;
}

const NarrativeView: React.FC<NarrativeViewProps> = ({ history, agents, onVote }) => {
  const [hasVoted, setHasVoted] = useState(false);
  
  const dominantAgent = agents.find(a => a.isDominant);
  const currentMoment = history[history.length - 1];

  const handleVote = (direction: 'escalate' | 'soothe') => {
    onVote(direction);
    setHasVoted(true);
    setTimeout(() => setHasVoted(false), 3000); // Reset vote cooldown
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 border border-slate-700 p-2 rounded shadow-xl">
          <p className="text-xs font-data text-slate-400">TIME: {label}</p>
          <p className="text-sm font-bold text-amber-500">
            EMOTION: {payload[0].value.toFixed(1)}
          </p>
          <p className="text-xs text-slate-300">
            AGENT: {payload[0].payload.dominantAgent}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="flex flex-col h-full space-y-4">
      {/* Dominant Agent Header */}
      <div className="relative p-6 rounded-xl overflow-hidden bg-gradient-to-r from-slate-900 to-slate-800 border border-slate-700/50 shadow-lg">
        <div className="absolute top-0 right-0 p-4 opacity-20">
            <Cpu className="w-24 h-24 text-amber-500" />
        </div>
        
        <div className="relative z-10">
            <h3 className="text-xs font-data text-amber-500 uppercase tracking-widest mb-1">Current Narrative Driver</h3>
            <h2 className="text-3xl font-opera text-slate-100 mb-2">
                {dominantAgent?.role.toUpperCase() || "SYSTEM"}
            </h2>
            <div className="flex items-center space-x-2">
                <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <p className="text-sm text-slate-400 font-sans italic">"{dominantAgent?.currentAction}"</p>
            </div>
        </div>
      </div>

      {/* Real-time Graph */}
      <div className="flex-grow bg-slate-900/50 rounded-xl border border-slate-800 p-4 relative min-h-[250px]">
        <h3 className="absolute top-4 left-4 text-xs font-data text-slate-500 uppercase">Emotional Trajectory</h3>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={history}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <YAxis hide domain={[-100, 100]} />
            <XAxis hide />
            <Tooltip content={<CustomTooltip />} />
            <Area 
                type="monotone" 
                dataKey="emotionalValue" 
                stroke="#f59e0b" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorValue)" 
                isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
        <div className="absolute bottom-4 left-4 right-4 flex justify-between text-xs text-slate-600 font-data">
            <span>PAST</span>
            <span>LIVE</span>
        </div>
      </div>

      {/* Audience Agency / Controls */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
            <h3 className="text-sm font-opera text-slate-300">Audience Agency</h3>
            {hasVoted && <span className="text-xs text-amber-500 font-data animate-pulse">INPUT RECEIVED</span>}
        </div>
        
        <div className="grid grid-cols-2 gap-4">
            <button
                onClick={() => handleVote('escalate')}
                disabled={hasVoted}
                className={`
                    relative overflow-hidden group p-6 rounded-lg border border-rose-900/50
                    transition-all duration-300 flex flex-col items-center justify-center space-y-2
                    ${hasVoted ? 'bg-slate-900 opacity-50 cursor-not-allowed' : 'bg-gradient-to-br from-slate-900 to-rose-950/30 hover:border-rose-500'}
                `}
            >
                <div className="absolute inset-0 bg-rose-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                <Flame className="w-8 h-8 text-rose-500" />
                <span className="font-opera text-lg tracking-wider">CONFLICT</span>
                <span className="text-xs text-rose-400 font-sans opacity-70">Escalate Tension</span>
            </button>

            <button
                onClick={() => handleVote('soothe')}
                disabled={hasVoted}
                className={`
                    relative overflow-hidden group p-6 rounded-lg border border-indigo-900/50
                    transition-all duration-300 flex flex-col items-center justify-center space-y-2
                    ${hasVoted ? 'bg-slate-900 opacity-50 cursor-not-allowed' : 'bg-gradient-to-br from-slate-900 to-indigo-950/30 hover:border-indigo-500'}
                `}
            >
                <div className="absolute inset-0 bg-indigo-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                <CloudRain className="w-8 h-8 text-indigo-400" />
                <span className="font-opera text-lg tracking-wider">HARMONY</span>
                <span className="text-xs text-indigo-300 font-sans opacity-70">Soothe Atmosphere</span>
            </button>
        </div>
      </div>
    </div>
  );
};

export default NarrativeView;