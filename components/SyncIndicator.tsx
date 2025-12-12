import React from 'react';
import { Activity, Music, Eye, Theater, AlertCircle } from 'lucide-react';
import { SystemSyncStatus } from '../types';

interface SyncIndicatorProps {
  status: SystemSyncStatus;
}

const SyncIndicator: React.FC<SyncIndicatorProps> = ({ status }) => {
  return (
    <div className="flex items-center space-x-4 bg-slate-900/80 backdrop-blur-md p-2 rounded-lg border border-slate-800">
      <div className="flex items-center space-x-2">
        <Activity className={`w-4 h-4 ${status.overallSync ? 'text-emerald-500' : 'text-rose-500 animate-pulse'}`} />
        <span className="text-xs font-data text-slate-400 hidden sm:inline">MAS SYNC</span>
      </div>
      
      <div className="h-4 w-px bg-slate-700" />
      
      <div className="flex space-x-3 text-xs font-data">
        <div className={`flex items-center space-x-1 ${status.musicLatency > 20 ? 'text-amber-500' : 'text-slate-300'}`}>
          <Music className="w-3 h-3" />
          <span>{status.musicLatency.toFixed(0)}ms</span>
        </div>
        <div className={`flex items-center space-x-1 ${status.visualLatency > 20 ? 'text-amber-500' : 'text-slate-300'}`}>
          <Eye className="w-3 h-3" />
          <span>{status.visualLatency.toFixed(0)}ms</span>
        </div>
        <div className={`flex items-center space-x-1 ${status.dramaLatency > 20 ? 'text-amber-500' : 'text-slate-300'}`}>
          <Theater className="w-3 h-3" />
          <span>{status.dramaLatency.toFixed(0)}ms</span>
        </div>
      </div>
      
      {!status.overallSync && (
         <AlertCircle className="w-4 h-4 text-rose-500 ml-auto" />
      )}
    </div>
  );
};

export default SyncIndicator;