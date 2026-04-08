export type Department =
  | 'investment'
  | 'sales'
  | 'finance'
  | 'hr'
  | 'marketing'
  | 'operations'
  | 'leads';

export interface AgentContext {
  companyId: string;
  userId?: string;
  department?: Department;
  query: string;
  retrievedNotes?: string[];
  profileSummary?: string;
  metadata?: Record<string, unknown>;
}

export interface AgentResponse {
  department: Department | 'platform' | 'personal';
  answer: string;
  sources: string[];
  confidence: 'low' | 'medium' | 'high';
  nextActions?: string[];
}

export interface PersonalProfile {
  userId: string;
  displayName: string;
  toneSummary: string;
  writingTraits: string[];
}
