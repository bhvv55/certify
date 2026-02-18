
import React, { useState } from 'react';
import { Fingerprint, Mail, Lock, ArrowRight, User } from 'lucide-react';

export default ({ onLogin }: { onLogin: (u: any) => void }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({ id: '1', name: 'Lead Auditor', email, role: 'VERIFIER' });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <form onSubmit={handleSubmit} className="w-full max-w-md bg-white rounded-[40px] shadow-2xl overflow-hidden border border-slate-100">
        <div className="bg-black p-12 text-center text-white">
          <Fingerprint className="w-16 h-16 mx-auto mb-6" />
          <h1 className="text-3xl font-black tracking-tighter uppercase">certifyAI</h1>
          <p className="opacity-40 text-xs font-bold uppercase tracking-widest mt-2">Forensic Entry Node</p>
        </div>
        <div className="p-10 space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest ml-1 opacity-40">Credentials</label>
            <input type="email" required placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" className="w-full p-5 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:border-black transition-all" />
            <input type="password" required placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" className="w-full p-5 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:border-black transition-all" />
          </div>
          <button type="submit" className="w-full py-5 bg-black text-white rounded-2xl font-black uppercase tracking-widest flex items-center justify-center space-x-3 hover:opacity-80 transition-all">
            <span>{isLogin ? 'Access System' : 'Create Identity'}</span>
            <ArrowRight size={18} />
          </button>
          <button type="button" onClick={() => setIsLogin(!isLogin)} className="w-full text-[10px] font-black uppercase tracking-widest opacity-30 hover:opacity-100">
            {isLogin ? 'Initialize New Account' : 'Return to Login'}
          </button>
        </div>
      </form>
    </div>
  );
};
