import React from 'react';
import { ProvenanceItem, CreationSource } from '../types';
import { ShieldCheck, User, Cpu, Users } from 'lucide-react';

interface ProvenanceViewProps {
  log: ProvenanceItem[];
}

const SourceBadge: React.FC<{ source: CreationSource }> = ({ source }) => {
  let colorClass = "";
  let Icon = ShieldCheck;

  switch (source) {
    case CreationSource.MAS_GENERATED:
      colorClass = "bg-purple-500/10 text-purple-400 border-purple-500/20";
      Icon = Cpu;
      break;
    case CreationSource.HUMAN_PRESET:
      colorClass = "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      Icon = User;
      break;
    case CreationSource.CO_CREATED:
      colorClass = "bg-amber-500/10 text-amber-400 border-amber-500/20";
      Icon = Users;
      break;
  }

  return (
    <span className={`flex items-center space-x-1 px-2 py-1 rounded-full text-[10px] font-bold uppercase border ${colorClass}`}>
      <Icon className="w-3 h-3" />
      <span>{source}</span>
    </span>
  );
};

const ProvenanceView: React.FC<ProvenanceViewProps> = ({ log }) => {
  return (
    <div className="h-full flex flex-col">
      <div className="mb-6">
        <h2 className="text-2xl font-opera text-slate-100 mb-2">Artistic Provenance</h2>
        <p className="text-sm text-slate-400 font-sans">
           Blockchain-verified attribution log for copyright and ethical auditing of the generated work.
        </p>
      </div>

      <div className="flex-grow overflow-y-auto space-y-2 pr-2">
        {log.slice().reverse().map((item) => (
          <div key={item.id} className="bg-slate-900/40 p-4 rounded-lg border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
             <div className="flex items-start space-x-4">
                <div className="text-xs font-data text-slate-500 mt-1">{item.timestamp}</div>
                <div>
                    <h4 className="text-sm font-bold text-slate-200">{item.element}</h4>
                    <p className="text-xs text-slate-400 font-sans">{item.description}</p>
                </div>
             </div>
             <div className="flex-shrink-0">
                <SourceBadge source={item.source} />
             </div>
          </div>
        ))}
        {log.length === 0 && (
            <div className="text-center text-slate-600 py-10 font-data">Waiting for generation events...</div>
        )}
      </div>
    </div>
  );
};

export default ProvenanceView;