
import React, { useState, useRef } from 'react';
import { Upload, Cpu, Search, Fingerprint, FileCheck2, Loader2, ShieldAlert } from 'lucide-react';
import { verifyCertificate } from '../services/geminiService';

export default ({ onVerificationComplete, theme }: { onVerificationComplete: (r: any) => void, theme: string }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const steps = ['Allocating Neural Engine', 'Ingesting Metadata', 'Forensic Audit', 'Weighted Fusion', 'Final Consensus'];

  const handleUpload = async (e: any) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsProcessing(true);
    setStep(0);
    const interval = setInterval(() => setStep(s => s < 4 ? s + 1 : s), 2000);

    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const result = await verifyCertificate(reader.result as string, file.type);
        clearInterval(interval);
        onVerificationComplete(result);
      } catch (err: any) {
        setError(err.message);
        setIsProcessing(false);
      }
    };
    reader.readAsDataURL(file);
  };

  if (isProcessing) return (
    <div className="max-w-xl mx-auto py-20 text-center space-y-12">
      <div className="w-32 h-32 bg-black rounded-[40px] flex items-center justify-center mx-auto shadow-2xl animate-pulse">
        <Cpu className="text-white w-12 h-12" />
      </div>
      <div className="space-y-4">
        <h2 className="text-3xl font-black uppercase tracking-tighter italic">Auditing Credential</h2>
        <p className="opacity-40 text-xs font-black uppercase tracking-[0.3em]">{steps[step]}</p>
      </div>
      <div className="w-full h-1.5 bg-current/10 rounded-full overflow-hidden">
        <div className="h-full bg-current transition-all duration-1000" style={{ width: `${(step+1)*20}%` }} />
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto animate-in py-10">
      <div className="text-center mb-16 space-y-4">
        <h1 className="text-6xl font-black uppercase tracking-tighter">Forensic <span className="italic opacity-20">Registry</span></h1>
        <p className="opacity-40 font-bold uppercase text-sm tracking-widest">Enterprise Credential Verification</p>
      </div>
      <div className="p-1.5 bg-black rounded-[48px] shadow-2xl">
        <label className="block border-2 border-white/20 border-dashed rounded-[44px] p-32 text-center cursor-pointer hover:bg-white/5 transition-all text-white group">
          <input type="file" className="hidden" onChange={handleUpload} />
          <Upload className="mx-auto mb-8 w-12 h-12 group-hover:scale-110 transition-all" />
          <h3 className="text-3xl font-black uppercase tracking-tighter">Ingest Document</h3>
          <p className="opacity-40 text-[10px] font-black uppercase tracking-widest mt-4">PDF • JPG • PNG (Max 10MB)</p>
        </label>
      </div>
      {error && <div className="mt-10 p-6 bg-rose-500/10 text-rose-500 border border-rose-500/20 rounded-3xl flex items-center space-x-4">
        <ShieldAlert /> <span className="font-bold text-sm">{error}</span>
      </div>}
    </div>
  );
};
