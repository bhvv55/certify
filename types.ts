
export enum VerificationStatus {
  GENUINE = 'GENUINE',
  FAKE = 'FAKE',
  SUSPICIOUS = 'SUSPICIOUS'
}

export interface ForgeryIndicator {
  type: 'text' | 'visual' | 'font' | 'signature' | 'metadata';
  label: string;
  weight: number; 
  score: number; 
  explanation: string;
  detectedIssues: string[];
}

export interface ExtractedData {
  candidateName: string;
  institution: string;
  certificateId: string;
  issueDate: string;
  qualification: string;
}

export interface VerificationResult {
  id: string;
  timestamp: string;
  status: VerificationStatus;
  confidenceScore: number;
  extractedData: ExtractedData;
  indicators: ForgeryIndicator[];
  summaryExplanation: string;
  imageUrl?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'VERIFIER' | 'ADMIN';
  institution?: string;
}

export interface AppState {
  user: User | null;
  history: VerificationResult[];
  favorites: VerificationResult[];
}
