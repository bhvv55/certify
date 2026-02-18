
import React from 'react';
import { VerificationResult, VerificationStatus } from '../types';
import { ShieldCheck, ShieldQuestion, ShieldAlert, ArrowLeft, Download, User, Building2, Calendar, FileText } from 'lucide-react';

export default ({ result, onBack, theme }: { result: VerificationResult, onBack: any, theme: string }) => {
  const isGenuine = result.status === 'GENUINE';
  const isSuspicious = result.status === 'SUSPICIOUS';
  
  return (
    <div className="space-y-10 animate-in">
      <button onClick={onBack} className="flex items-center space-x-3 opacity-40 hover:opacity-100 transition-all uppercase text-[10px] font-black tracking-widest">
        <ArrowLeft size={16} /> <span>Return to Terminal</span>
      </button>

      <div className={`p-12 rounded-[48px] border-2 flex flex-col md:flex-row items-center gap-12 ${isGenuine ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-600' : isSuspicious ? 'bg-amber-500/5 border-amber-500/20 text-amber-500' : 'bg-rose-500/5 border-rose-500/20 text-rose-500'}`}>
        <div className="relative flex-shrink-0">
          <svg className="w-40 h-40 transform -rotate-90">
            <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" className="opacity-10" />
            <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray={440} strokeDashoffset={440 - (440 * result.confidenceScore) / 100} strokeLinecap="round" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-black tracking-tighter">{Math.round(result.confidenceScore)}%</span>
            <span className="text-[9px] font-black uppercase opacity-40">Index</span>
          </div>
        </div>
        <div className="text-center md:text-left space-y-4">
          <h2 className="text-5xl font-black uppercase tracking-tighter">{result.status.replace('_', ' ')}</h2>
          <p className="text-lg font-medium opacity-70 italic max-w-xl">"{result.summaryExplanation}"</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="p-10 bg-current/5 border border-current/10 rounded-[40px] space-y-8">
           <h3 className="text-[10px] font-black uppercase tracking-widest opacity-40">Metadata Decomposition</h3>
           {[
             { l: 'Candidate', v: result.extractedData.candidateName, i: User },
             { l: 'Institution', v: result.extractedData.institution, i: Building2 },
             { l: 'Qualification', v: result.extractedData.qualification, i: FileText },
             { l: 'Issue Date', v: result.extractedData.issueDate, i: Calendar }
           ].map((f, i) => (
             <div key={i} className="flex items-center space-x-6">
               <div className="p-3 bg-current/5 rounded-xl"><f.i size={20} className="opacity-40" /></div>
               <div>
                 <p className="text-[10px] font-black uppercase tracking-widest opacity-30">{f.l}</p>
                 <p className="text-xl font-black tracking-tight uppercase">{f.v}</p>
               </div>
             </div>
           ))}
        </div>
        <div className="space-y-4">
          <h3 className="text-[10px] font-black uppercase tracking-widest opacity-40 ml-4">Weighted Indicators</h3>
          {result.indicators.map((ind, i) => (
            <div key={i} className="p-6 bg-current/5 border border-current/10 rounded-[32px] flex items-center justify-between">
              <div>
                <p className="font-black uppercase text-xs tracking-tight">{ind.label}</p>
                <p className="text-xs opacity-50 mt-1">{ind.explanation}</p>
              </div>
              <div className="text-right">
                <p className={`font-black ${ind.score > 80 ? 'text-emerald-500' : 'text-amber-500'}`}>{ind.score}%</p>
                <p className="text-[9px] font-bold opacity-30 uppercase">Impact</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
