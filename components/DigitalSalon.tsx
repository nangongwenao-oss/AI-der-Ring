import React from 'react';
import { MessageSquare, Share2, BookOpen } from 'lucide-react';

const DigitalSalon: React.FC = () => {
  return (
    <div className="h-full flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-xl p-8">
        <BookOpen className="w-12 h-12 text-amber-500 mx-auto mb-4" />
        <h2 className="text-2xl font-opera text-slate-100 mb-2">Digital Humanities Salon</h2>
        <p className="text-slate-400 mb-8 font-sans">
          Join the discourse on "Total Art Work" (Gesamtkunstwerk) in the age of algorithmic generation.
        </p>
        
        <div className="space-y-3">
          <button className="w-full flex items-center justify-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-200 py-3 rounded-lg transition-colors font-sans text-sm">
            <MessageSquare className="w-4 h-4" />
            <span>Enter Live Discussion</span>
          </button>
          
          <button className="w-full flex items-center justify-center space-x-2 bg-transparent border border-slate-700 hover:border-slate-500 text-slate-400 py-3 rounded-lg transition-colors font-sans text-sm">
            <Share2 className="w-4 h-4" />
            <span>Share Research Note</span>
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800 text-left">
          <h4 className="text-xs font-bold text-slate-500 uppercase mb-2">Active Topics</h4>
          <ul className="space-y-2 text-sm text-slate-300 font-sans">
            <li className="flex items-center"><span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></span>Algorithmic Authorship Paradox</li>
            <li className="flex items-center"><span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></span>Wagner's Leitmotif as Data Structure</li>
            <li className="flex items-center"><span className="w-1.5 h-1.5 bg-slate-600 rounded-full mr-2"></span>Latency & Aesthetic Experience</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DigitalSalon;