import { complete } from '../services/anthropic.js';
import { departmentPrompts } from '../prompts/departmentPrompts.js';
import type { AgentContext, AgentResponse, Department } from '../types/index.js';

export async function runDepartmentAgent(
  department: Department,
  context: AgentContext
): Promise<AgentResponse> {
  const system = departmentPrompts[department];
  const prompt = `
Company ID: ${context.companyId}
Department: ${department}
User query: ${context.query}

Retrieved context:
${(context.retrievedNotes ?? []).map((n, i) => `${i + 1}. ${n}`).join('\n')}

Return a practical answer with clear recommendations.
`;

  const answer = await complete(system, prompt);

  return {
    department,
    answer,
    sources: context.retrievedNotes ?? [],
    confidence: 'medium',
    nextActions: ['Review AI output', 'Optionally write results to audit table']
  };
}
