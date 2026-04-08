import { createClient } from '@supabase/supabase-js';
import { env } from './env.js';

export const supabase = createClient(env.supabaseUrl, env.supabaseKey, {
  auth: { persistSession: false }
});

export async function getCompanySnapshot(companyId: string) {
  return {
    companyId,
    portfolioUnits: 148,
    activeListings: 19,
    openMaintenanceTickets: 11,
    delinquentAccounts: 7
  };
}

export async function searchKnowledge(companyId: string, query: string) {
  // Replace with real pgvector RPC or SQL query
  return [
    `Knowledge match for "${query}" within company ${companyId}`,
    'Recent leasing notes indicate transport proximity improves conversion.',
    'Operations summary shows maintenance response time impacts review quality.'
  ];
}

export async function getPersonalProfile(userId: string) {
  return {
    userId,
    displayName: 'Sarah Cohen',
    toneSummary: 'Concise, warm, direct, professional.',
    writingTraits: ['short paragraphs', 'clear CTA', 'friendly close']
  };
}
