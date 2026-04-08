import { complete } from '../services/anthropic.js';
import { getPersonalProfile } from '../services/supabase.js';
import type { AgentResponse } from '../types/index.js';

export async function draftInUserVoice(userId: string, originalMessage: string): Promise<AgentResponse> {
  const profile = await getPersonalProfile(userId);

  const system = 'You are a Personal AI Assistant that drafts messages in the employee’s preferred tone.';
  const prompt = `
User: ${profile.displayName}
Tone summary: ${profile.toneSummary}
Writing traits: ${profile.writingTraits.join(', ')}

Draft a reply to this message:
${originalMessage}
`;

  const answer = await complete(system, prompt);

  return {
    department: 'personal',
    answer,
    sources: [profile.toneSummary, ...profile.writingTraits],
    confidence: 'medium',
    nextActions: ['Let the employee edit the draft', 'Track accepted edits for future tuning']
  };
}
