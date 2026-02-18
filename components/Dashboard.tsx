
import React from 'react';
import { VerificationResult, VerificationStatus } from '../types';
import { CheckCircle2, AlertTriangle, XCircle, FileSearch, Activity } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

export default ({ history, theme }: { history: VerificationResult[], onNavigate: any, theme: string }) => {
  const stats = [
    { label: 'Audits', val: history.length, icon: FileSearch },
    { label: 'Genuine', val: history.filter(v => v.status === 'GENUINE').length, icon: CheckCircle2 },
    { label: 'Review', val: history.filter(v => v.status === 'SUSPICIOUS').length, icon: AlertTriangle },
    { label: 'Risk', val: history.filter(v => v.status === 'FAKE').length, icon: XCircle },
  ];

  return (
    <div className="space-y-10 animate-in">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-4xl font-black tracking-tighter uppercase">Audit Summary</h2>
          <p className="opacity-40 font-bold uppercase text-xs tracking-widest">Network Node Statistics</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <div key={i} className="p-8 bg-current/5 border border-current/10 rounded-[32px] hover:scale-105 transition-all">
            <s.icon className="mb-4 opacity-40" />
            <p className="text-5xl font-black tracking-tighter leading-none">{s.val}</p>
            <p className="text-[10px] font-black uppercase tracking-widest opacity-40 mt-4">{s.label}</p>
          </div>
        ))}
      </div>
      <div className="p-10 bg-current/5 border border-current/10 rounded-[40px] h-96">
        <h3 className="text-xs font-black uppercase tracking-widest mb-10 flex items-center space-x-3 opacity-40">
          <Activity size={16} />
          <span>Volume Trends</span>
        </h3>
        <ResponsiveContainer width="100%" height="80%">
          <AreaChart data={[{n:'Mon',v:10},{n:'Tue',v:25},{n:'Wed',v:15},{n:'Thu',v:32},{n:'Fri',v:history.length}]}>
            <XAxis dataKey="n" hide />
            <YAxis hide />
            <Tooltip />
            <Area type="monotone" dataKey="v" stroke="currentColor" fill="currentColor" fillOpacity={0.1} strokeWidth={4} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
